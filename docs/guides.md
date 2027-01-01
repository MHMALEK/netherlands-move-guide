# Adding content without crowding the site

For people who have just moved, or are thinking about it. They should find one thing quickly, not see everything at once.

## The map

`src/content/subjects.js` is the map of the site: six subjects, each with a few groups of at most 6 pages. Every page has exactly one place on it, and `subjects.test.js` fails when one is missing or there twice. The link to the page above, the breadcrumbs for search engines and the menu are read from it.

| Place | What is there, and nothing else |
| --- | --- |
| Home | search, the next task (or "why are you coming?"), the six subjects |
| My plan | the tasks of someone's own move. The next 3 on top, then closed stages, the last one is the years after. Everything to change about it is behind one line |
| Guides | everything to read or use, under its subject |
| Urgent help | phone numbers, free help, scams |

The account is in the header. Home, the menu and the footer stay as they are: if something must be added there, something else leaves.

## Where something new goes

- **In the group of its subject** in `subjects.js`. Two pages that answer the same need get one row: the other goes in `covers`, and the first page links to it.
- **A plan page** (steps to tick, `StagePlan`): at most one new one per subject, and only if no existing plan fits. It is not added to `LISTS` or `USEFUL_PAGES`. Its storage key goes in `tickLists.js`, so that ticks are saved in accounts.
- **A check** (short questions, a personal answer, such as `/allowances` and `/what-to-bring`): one question at a time (`src/components/Questions.jsx`), answers only in the browser tab, and its path in `withoutAnswers` of `analyticsOptions.js`.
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
- **Plans and timelines** use `Stage` with rows (`TaskRow`, `Row`): name and deadline only, the rest on a tap. In a guide the stage where someone is now starts open (`useStages`). In My plan all stages start closed, because the next tasks are above them.
- **Every row that opens** has the same down arrow (`Fold`, `KeptDetails`, `Row`), every row that leads to a page the arrow to the side (`LinkRow`). Lists are white panels with lines, no loose cards.
- What is closed is still in the HTML, for search engines.

## How a long guide looks

- One question per article. The title is the question the reader has.
- `short` is always open: at most 5 lines, enough for someone who reads nothing else.
- Sections are closed and open on a tap. About 7 at most. The heading says what is inside, because that is all someone sees at first.
- A section is about 6 lines and 1 to 3 links. Longer usually means two sections, or a link to a good page elsewhere.
- Comparisons fit a phone without scrolling sideways: one block per question, the answers under each other.
- At most one extra control per page (such as "Is this wrong?"), quiet and at the end.
