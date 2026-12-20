import instructions from '../src/content/assistant.md?raw';
import { chat } from './chat.mjs';

export default {
  fetch(request, env) {
    return chat(request, env, instructions);
  },
};
