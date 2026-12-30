# Languages

| Address                      | Language                             |
| ---------------------------- | ------------------------------------ |
| `/start`, `/global`, `/ind`… | English                              |
| `/fa/start`, `/fa/global`…   | Persian, right to left               |
| `/ir`                        | old address, goes to `/fa/global`    |
| `/fr`                        | French labels around English content |

Every page has the same address in Persian with `/fa` in front. `src/main.jsx` gives the router `/fa` as its base,
so links inside the app need no language. Ask `useLocale().language` for the language.
`src/content/siteLanguage.js` decides who goes to `/fa`: whoever chose Persian before, or whose browser is in
Persian, when they open `/`. The switch in the header opens the same page in the other language.

## Where the Persian text is

- Labels: `src/utils/translations.js`.
- Short texts next to the English: `{ en, fa }`, read with `inLanguage(text, language)`.
- Longer texts: `src/content/fa/` (loaded only on `/fa`), by id, Sanity title or article slug. `src/content/persian.js` puts them over the
  English. Sanity holds only the English text.
- Without a Persian text the English one shows, left to right (`englishProps`).

## Rules for the text

- Plain, polite Persian («شما»), with the Dutch word a reader will meet in brackets.
- Say nothing the English text or its official page does not say.
- A phone number stands between `\u2066` and `\u2069`. Otherwise 0900-8844 shows as 8844-0900.

## After a change

- `node --test src/content/*.test.js` fails when a step, label or deadline has no Persian text.
- `npm run check:persian` says which English texts in Sanity changed after the Persian was written.
  After updating the Persian text, run `npm run check:persian -- --save`.
