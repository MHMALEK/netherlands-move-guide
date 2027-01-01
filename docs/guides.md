# Adding content without crowding the site

For people who have just moved, or are thinking about it. They should find one thing quickly, not see everything at once.

## Where it goes

- **Home, the bottom menu and the footer stay as they are.** A new guide gets no entry there. If something really belongs on Home, something else leaves.
- **Articles** go in a subject in `src/content/articles/subjects.js`, at most 6 per subject.
- **A plan page** (steps to tick, `StagePlan`) is listed under `plans` of its subject. At most one new one per subject, and only if no existing plan fits. It is not added to `LISTS`, `START_OPTIONS` or `USEFUL_PAGES`. Its storage key goes in `tickLists.js`, so that ticks are saved in accounts.
- **A check** (short questions, a personal answer, such as `/allowances` and `/what-to-bring`) is listed under `plans` of its subject too. One question at a time (`src/components/Questions.jsx`), answers only in the browser tab, and its path in `withoutAnswers` of `analyticsOptions.js`.
- Everything new can be found with the search (`src/hooks/useSearchEntries.js`). It shows the best 3 of at most 5 kinds first, so a title needs the word people type, and `also` the other words for it.

## One fact, one place

| Someone wants | It goes in |
| --- | --- |
| to do one thing now | a question on `/how`: about 2 lines and 5 steps |
| to understand or choose | an article |
| to know what comes when | a plan: what and when, with a link to the article for the why |
| the meaning of a word | `/words` |

Explain a fact in one of these and link to it from the others. Before adding a question, look whether an existing one only needs more search words in `also`.

## Buttons, links and lists

- **One main button per item** (`MainButton`, orange): the official page, or our short answer. At most one other link stays in sight, the rest goes under "More links" (`MoreLinks`).
- **A short answer opens over the page**, not as a new page: links to `/how#…` and `/topic/…` go through `InsideLink` or `SheetLink` (`src/content/sheets.js` says which). Back closes it. Plans, articles and checks are pages.
- **Plans and timelines** use `Stage` with rows (`TaskRow`, `Row`): name and deadline only, the rest on a tap. Only the stage where someone is now starts open (`useStages`).
- **Every row that opens** has the same down arrow (`Fold`, `KeptDetails`, `Row`), every row that leads to a page the arrow to the side (`LinkRow`). Lists are white panels with lines, no loose cards.
- What is closed is still in the HTML, for search engines.

## How a long guide looks

- One question per article. The title is the question the reader has.
- `short` is always open: at most 5 lines, enough for someone who reads nothing else.
- Sections are closed and open on a tap. About 7 at most. The heading says what is inside, because that is all someone sees at first.
- A section is about 6 lines and 1 to 3 links. Longer usually means two sections, or a link to a good page elsewhere.
- Comparisons fit a phone without scrolling sideways: one block per question, the answers under each other.
- At most one extra control per page (such as "Is this wrong?"), quiet and at the end.
