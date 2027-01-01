# Adding content without crowding the site

For people who have just moved, or are thinking about it. They should find one thing quickly, not see everything at once.

## The map

`src/content/subjects.js` is the map of the site: six subjects, each with a few groups of at most 6 pages. Every page has exactly one place on it, and `subjects.test.js` fails when one is missing or there twice. The link to the page above, the breadcrumbs for search engines and the menu are read from it.

| Place | What is there, and nothing else |
| --- | --- |
| Home | search, the day of arrival or the next step with its date, four questions, six apps and four articles |
| Step by step (`/steps`) | the nine steps of `src/content/guideSteps.js`, as a list to tick or one on a screen. What is not for everyone is behind a closed line, and so are the full plans per reason for coming (`/global`, `/work`, …) |
| Questions (`/how`) | everything to look up: the search, the six subjects, the tools, all questions behind one line |
| Urgent help, in the header | phone numbers, free help, scams |

What belongs on Home or in the menu tells someone what to do now. Apps and articles are support, so on Home they come last (`homeHelp.js`), and each step has at most three that fit it (`help`).

On a phone the account is in the footer, on a wide screen in the header. Home, the menu and the footer stay as they are: if something must be added there, something else leaves.

## The nine steps

- A step says until when, why in one sentence, at most 3 things to bring, and one main button. A longer explanation goes in the question or article behind that button.
- There are nine. A new one replaces another one. A task for some people goes in `ONLY_FOR_SOME`.
- A step shares its tick with the task on the full plan. Its deadline comes from `personalDeadlines.js`, never written in the step. A step without one has a date we suggest (`window`), worded and coloured differently and never late. The steps stand in the order of these dates.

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
- **Plans and timelines** use `Stage` with rows (`TaskRow`, `Row`): name and deadline only, the rest on a tap. In a guide the stage where someone is now starts open (`useStages`). In a full plan all stages start closed, because the next tasks are above them.
- **Every row that opens** has the same down arrow (`Fold`, `KeptDetails`, `Row`), every row that leads to a page the arrow to the side (`LinkRow`). Lists are white panels with lines, no loose cards, no shadows.
- What is closed is still in the HTML, for search engines.

## How a long guide looks

- One question per article. The title is the question the reader has.
- `short` is always open: at most 5 lines, enough for someone who reads nothing else.
- Sections are closed and open on a tap. About 7 at most. The heading says what is inside, because that is all someone sees at first.
- A section is about 6 lines and 1 to 3 links. Longer usually means two sections, or a link to a good page elsewhere.
- Comparisons fit a phone without scrolling sideways: one block per question, the answers under each other.
- At most one extra control per page (such as "Is this wrong?"), quiet and at the end.
