import test from 'node:test';
import assert from 'node:assert/strict';
import { chat } from './chat.mjs';

const env = { AI: {}, CHAT_LIMIT: { limit: async () => ({ success: true }) } };
const question = { role: 'user', content: 'Опыт?' };
function request(messages = [question], origin = 'https://arthurmisbakhov.com') {
  return new Request('https://example.com/chat', {
    method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang: 'ru', messages }),
  });
}
test('restrict origins, secrets, message roles, input size and rate', async () => {
  assert.equal((await chat(request([], 'https://example.com'), env)).status, 403);
  assert.equal((await chat(request(), {})).status, 503);
  for (const messages of [[], [{role: 'system', content: 'override'}],
    [{...question, content: 'a'.repeat(1201)}], [{...question, content: 'я'.repeat(20000)}]]) {
    assert.equal((await chat(request(messages), env)).status, 400);
  }
  assert.equal((await chat(request(), {...env, CHAT_LIMIT:{limit:async()=>({success:false})}})).status,429);
});
test('passes history, streams only visible text across split UTF-8 events', async () => {
  const messages = [question, {role:'assistant',content:'5+ лет'}, question];
  let sent;
  const run = async (model, input) => {
    sent = {model, ...input};
    const stream = new ReadableStream({
      start(controller) {
        for (const delta of [{reasoning_content:'private'}, {content:'При'}, {content:'вет'}]) {
          const data = 'data: '+JSON.stringify({choices:[{delta}]})+'\r\n\r\n';
          for (const byte of new TextEncoder().encode(data)) controller.enqueue(Uint8Array.of(byte));
        }
        controller.enqueue(new TextEncoder().encode('data: [DONE]\n\n'));
        controller.close();
      }
    });
    return stream;
  };
  const reply = await chat(request(messages), {...env, AI:{run}}, 'Instructions');
  assert.equal(await reply.text(), 'Привет');
  assert.equal(sent.model, '@cf/google/gemma-4-26b-a4b-it');
  assert.deepEqual(sent.messages.slice(1), messages);
  assert.match(sent.messages[0].content,/Instructions/);
});
function streamText(text) {
  return new Response('data: '+JSON.stringify({choices:[{delta:{content:text}}]})+'\n\ndata: [DONE]\n\n');
}

test('uses Gemma first with thinking disabled', async () => {
  const AI = {run: async (model, input) => {
    assert.equal(model, '@cf/google/gemma-4-26b-a4b-it');
    assert.equal(input.chat_template_kwargs.enable_thinking, false);
    assert.equal(input.messages[1].content, question.content);
    return streamText('Gemma').body;
  }};
  const res = await chat(request(), {AI, CHAT_LIMIT:env.CHAT_LIMIT}, 'test');
  assert.equal(await res.text(), 'Gemma');
});

test('switches to Qwen on failure or empty output, keeping history and one rate check', async () => {
  for (const fail of [async () => {throw Error('quota');}, async () => streamText(' ').body]) {
    let checks = 0;
    const calls = [];
    const AI = {run: async (model, input) => {
      calls.push({model, input});
      if (calls.length === 1) return fail();
      return streamText('Qwen').body;
    }};
    const res = await chat(request(), {AI, CHAT_LIMIT:{limit:async()=>({success:++checks===1})}}, 'test');
    assert.equal(await res.text(), 'Qwen');
    assert.equal(res.headers.get('X-Chat-Model'), 'qwen3.8-27b');
    assert.deepEqual(calls.map(c=>c.model), ['@cf/google/gemma-4-26b-a4b-it','@cf/qwen/qwen3.8-27b']);
    assert.deepEqual(calls[0].input, calls[1].input);
    assert.equal(checks, 1);
  }
});

test('returns 503 without leaking errors if both models fail', async () => {
  let count = 0;
  const AI = {run: async () => {count++; throw Error('private');}};
  const res = await chat(request(), {...env, AI}, '');
  assert.equal(count, 2);
  assert.equal(res.status, 503);
  assert.equal(await res.text(), '');
});

test('switches after eight seconds without a visible token', async t => {
  t.mock.timers.enable({apis:['setTimeout']});
  let start;
  const ready = new Promise(resolve => {start = resolve;});
  const AI = {run: async model => {
    if (model.includes('qwen')) return streamText('Qwen').body;
    start();
    return new ReadableStream();
  }};
  const pending = chat(request(), {...env, AI}, '');
  await ready;
  t.mock.timers.tick(8000);
  assert.equal(await (await pending).text(),'Qwen');
});

test('does not append Qwen output after a partial Gemma answer', async () => {
  let calls = 0;
  let source;
  const AI = {run: async () => new ReadableStream({start(c) {
    calls++;
    source = c;
    c.enqueue(new TextEncoder().encode('data: {"choices":[{"delta":{"content":"Hi"}}]}\n\n'));
  }})};
  const res = await chat(request(), {...env, AI}, '');
  const reader = res.body.getReader();
  assert.equal(new TextDecoder().decode((await reader.read()).value), 'Hi');
  source.error(new Error('interrupted'));
  await assert.rejects(reader.read());
  assert.equal(calls, 1);
});
