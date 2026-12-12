import type { Locale } from './home';

// Temporary filler for checking scrolling inside the summary popup.
const paragraphs = {
  ru: [
    'В маленьком городе у моря каждое утро начиналось с необычного звука: старые часы на площади играли новую мелодию. Никто не знал, кто меняет пластинки внутри механизма. Булочник предполагал, что это ветер, библиотекарь винил чаек, а местный кот просто ждал, когда откроется рыбная лавка.',
    'Однажды на остановке появился зелёный чемодан с наклейкой «Открывать только в четверг». Был понедельник, поэтому жители поставили рядом стул и организовали дежурство. К четвергу чемодан успел стать местной достопримечательностью. Внутри обнаружились шерстяной шарф, карта незнакомого острова и инструкция по выращиванию облаков.',
    'На крыше соседнего дома рос сад из бумажных деревьев. В дождь листья складывались в маленькие кораблики и уплывали по водосточной трубе. Садовник собирал их внизу, сушил на подоконнике и снова развешивал по веткам. Он считал, что путешествия идут на пользу даже бумаге.',
    'Почтальон привозил письма на синем велосипеде без звонка. Вместо него на руле сидела игрушечная утка и важно кивала прохожим. Самыми сложными адресами были «дом, где пахнет корицей» и «третий балкон после заката». Удивительно, но письма почти всегда находили своих получателей.',
    'В музее забытых вещей хранились одинокие варежки, недописанные списки покупок и ключи от давно исчезнувших дверей. Самым ценным экспонатом считалась совершенно пустая коробка. Экскурсовод говорил, что в ней находится отличный повод ничего не делать, и просил посетителей не трогать его руками.',
    'По вечерам в кафе собирались люди, которые придумывали названия ещё не существующим улицам. Им нравились переулок Тёплого Света, площадь Медленных Разговоров и набережная Запасного Времени. Самую короткую улицу решили назвать «Ещё чуть-чуть», но никак не могли договориться, куда она должна вести.',
    'За городом стояла оранжерея, в которой вместо цветов выращивали хорошие идеи. Маленькие идеи поливали из пипетки, большие пересаживали в просторные горшки, а слишком шумные выносили на балкон. Иногда одна из них убегала через открытую форточку и превращалась в неожиданное письмо от старого друга.',
    'Когда наступала ночь, маяк поворачивал луч в сторону леса, чтобы деревья не боялись темноты. Лес отвечал тихим шелестом, море притворялось спящим, а смотритель записывал в журнал: «Всё на месте. Ветер умеренный. Завтра можно попробовать ещё что-нибудь интересное». На этом день наконец заканчивался.',
  ],
  en: [
    'In a small seaside town, every morning began with an unusual sound: the old clock in the square played a different tune. Nobody knew who changed the records inside. The baker blamed the wind, the librarian suspected the seagulls, and the local cat simply waited for the fish shop to open.',
    'One day a green suitcase appeared at the bus stop with a label that read, “Open on Thursday.” It was Monday, so the neighbours brought a chair and took turns watching it. By Thursday, the suitcase had become a local attraction. Inside were a scarf, a mysterious map, and instructions for growing clouds.',
    'A garden of paper trees grew on the roof next door. When it rained, the leaves folded themselves into little boats and sailed down the drainpipe. The gardener collected them, dried them on a windowsill, and hung them back on the branches. He believed travel was good even for paper.',
    'The postman delivered letters on a blue bicycle with no bell. A toy duck sat on the handlebars instead, nodding importantly at everyone he passed. His trickiest addresses included “the house that smells of cinnamon” and “the third balcony after sunset.” Somehow, almost every letter found its owner.',
    'The museum of forgotten things kept unmatched mittens, unfinished shopping lists, and keys to doors that no longer existed. Its most valuable exhibit was an entirely empty box. The guide explained that it contained a very good excuse to do nothing and politely asked visitors not to touch it.',
    'Every evening, people gathered in the café to invent names for streets that did not exist yet. They liked Warm Light Lane, Slow Conversation Square, and Spare Time Quay. They decided to call the shortest street “Just a Little Further,” although nobody could agree where it ought to lead.',
    'Outside the town stood a greenhouse where good ideas grew instead of flowers. Small ideas were watered with a dropper, larger ones were given bigger pots, and particularly noisy ones were moved to the balcony. Occasionally, an idea escaped through a window and became an unexpected letter from an old friend.',
    'At night, the lighthouse turned its beam toward the forest so the trees would not be afraid of the dark. The sea pretended to be asleep while the keeper wrote in his notebook: “Everything is where it belongs. A gentle breeze. Tomorrow we can try something interesting.” Then the day finally ended.',
  ],
} satisfies Record<Locale, string[]>;

export const summaryPlaceholder = (lang: Locale) =>
  Array.from({ length: 32 }, (_, index) => paragraphs[lang][index % paragraphs[lang].length]);
