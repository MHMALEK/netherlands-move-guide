# HomeToNL handoff

Give this file to a new local agent. It replaces the cloud chat. Read it before changing the app.

Repo: https://github.com/MHMALEK/netherlands-move-guide
Branch: `cursor/chooser-landing-1d57`
Pull request: https://github.com/MHMALEK/netherlands-move-guide/pull/1 (draft)
Latest commit on that branch includes this file once it is pulled.

```bash
git fetch origin
git checkout cursor/chooser-landing-1d57
npm install
npm run dev
```

Open `http://localhost:5173/start`. The existing checklist stays at `http://localhost:5173/global`.

The person is moving the work to their own PC. Do not assume a cloud desktop. Do not start a new product direction.

## What the product is

HomeToNL is the start-here guide for anyone moving to the Netherlands. It covers preparing the move through the first weeks after arrival. It shows stored steps in order, what to do, and a link to the official place. HomeToNL does not own the rules and does not keep a case file.

Nothing is generated when someone asks. Timelines, steps, articles, apps, and contacts are stored first. The box and the suggestions only choose which stored pieces to show. If nothing stored matches, the app says we have no data yet.

## Locked decisions

- Before the move, and the first weeks after arrival.
- One guide for everyone who moves. Not a separate product per visa, job, or nationality.
- Several stored timelines. The person is sent to the right one.
- English in the first version.
- Origin country can change which steps are shown, but only when a variant is stored. Otherwise the shared steps are shown. No origin variants are stored yet, so the app does not ask for a country.
- Progress stays on the device. No account in the first version.
- No passports, BSN, IND case numbers, or uploaded documents.

## The four timelines

1. **Settle in** (`settle-in`). Before arrival through the first weeks. This one already exists in Sanity.
2. **Family or friends visiting** (`family-visit`). A short stay with someone here. Steps not stored yet.
3. **Bring a partner or family** (`bring-family`). They come to live here. Steps not stored yet. This is separate from the IND timeline.
4. **IND residence permit** (`ind`). One residence-permit path, in order, each step pointing at IND. Steps not stored yet.

Inside settle-in, one shared path is enough for the first version. Do not split it by work, study, or protection yet.

## What the current app already had

The app is React, Vite, and Tailwind. The home page at `/global` loads phases and checklist items from Sanity project `wdnm68zw`, dataset `production`, through `src/services/api.js` (`fetchPhases`, `fetchChecklistItems`). Ticks are in `localStorage` under `hometo.checklist.v1.${locale}`.

Published Sanity content, last read during discovery:

- 6 English phases: Before arrival, Step 2 - Legal Presence, Step 3 - After Arrival Setup, First month, Moving in, Settling in. One guide category, “General”.
- 26 unique checklist steps (31 documents; five Settling-in titles are duplicated). Each has a summary, a deadline sentence, and a how-to. Most have no official URL. Six have a `moreInfoLink`. The `sources` list is empty.
- 70 useful apps with links, including IND, DigiD, Belastingdienst, and Juridisch Loket. Not attached to steps.
- 4 article records with a title, a short blurb, a source URL, and an empty long body.
- No published guides, requirements, countries, or posts. The personalization wizard is not on a live route. Do not bring that wizard back as the front door.
- The visa steps in Sanity lean on a work move (employer as IND sponsor). That is narrower than one shared path. Do not rewrite those how-tos in this pass.
- Official portal links and “useful websites” are hardcoded in React components, separate from the steps.
- There is no model call and no generation of a plan in the old app.

A fuller review lives in the HomeToNL project store as `docs/existing-resources-review.md`. The original brief is `docs/product-discovery.md`. The ticket list is `docs/build-plan.md`. Those three files are in the project store, not in this git repo, unless someone copies them.

## What was built

A new landing page, not a replacement of the checklist.

- `/` redirects to `/start`.
- `/start` is the landing page: `src/pages/Start.jsx`.
- `/global` is the existing English guide.

First view, top to bottom:

- A white header bar: an “H” mark, hometo.nl, the line “Start here, before and after you arrive”, and a “Current guide” link to `/global`.
- The opening “What do you need?” plus one sentence.
- Three insight cards. Keep these. The person said the cards look good.
  - “308k / people immigrated in 2025 · CBS”. That figure is Statistics Netherlands for 2025. Do not invent a percentage of people who feel lost.
  - “The order / is what gets lost after landing”.
  - “We show it / stored steps, then the official page”.
- An ask box labeled “Ask”, the button “Show the guide”, and four suggestion pills.
- A timeline example card titled “Settle in”, with Before arrival marked done, Register marked next, then BSN, then DigiD and insurance. Button “Open these steps” goes to `/global`. Keep this card. The person said it looks good.

The first header was only the word “hometo.nl” on a beige page. The person did not like that header or the landing around it. The bar and the larger opening are the latest try. They have not signed off on that second version. The insight cards and the timeline card are the parts to preserve.

Behavior:

- A tap sets a timeline id. No model call.
- Typed text is `POST /api/choose-timeline` with `{ "text" }`.
- The response is only `{ type, id, questionId }`.
  - `type: "timeline"` and an id opens that guide.
  - `type: "clarify"` and `questionId` shows a stored question.
  - `type: "none"` shows “We have no data yet.”
- Stored questions:
  - `family-visit-or-live`: “Is this a short visit, or are they coming to live here?” Skip opens `family-visit`.
  - `settle-or-ind`: “Do you want the steps to set up life here, or the residence-permit path?” Skip opens `settle-in`.
- The last choice is saved in `localStorage` as `hometo.choice.v1`.
- Settle-in is the only timeline with `stored: true`. The landing does not render the Sanity checklist itself. “Open these steps” goes to `/global`, which still loads every Sanity phase with no timeline filter.
- The other three choices show “No steps are stored for this yet.”
- In local dev, Vite serves `/api/choose-timeline` (`vite.config.js`). On Vercel, `api/choose-timeline.js` does it. `vercel.json` must not rewrite `/api` to `index.html`.

Matching:

- Typed text is matched by the model when `OPENAI_API_KEY` is set. Optional `OPENAI_MODEL` (default `gpt-4o-mini`) and `OPENAI_BASE_URL`.
- The model may return only a stored timeline id, a stored `clarify` id, or `none`. `normalizeChoice` in `src/content/matchTimeline.js` drops anything else.
- The model must not write a plan, a step, or an article.
- If the key is missing or the call fails, `matchTimeline` uses a phrase list and returns the same shape. The buttons still work with no model.
- The Sanity API and the model do different jobs. Sanity returns stored steps. The model only names which timeline to open.

Code map:

- `src/pages/Start.jsx` — landing UI
- `src/content/timelines.js` — the four timelines and the two follow-up questions
- `src/content/matchTimeline.js` — phrase fallback and validation of the model answer
- `src/content/chooseTimeline.js` — model call, then phrase fallback
- `src/content/matchTimeline.test.js` — `node --test src/content/matchTimeline.test.js`
- `api/choose-timeline.js` — Vercel route
- `src/App.jsx` — routes

## Official pages already found for later tickets

Use these. Do not restate their rules as if HomeToNL wrote them. Amounts, ages, and document lists stay on the official page.

Family or friends visiting:

- https://www.netherlandsworldwide.nl/visa-the-netherlands/invite-to-netherlands
- https://www.netherlandsworldwide.nl/visa-the-netherlands/checklist-schengen-visa-family-friends
- https://ind.nl/en/short-stay

Bring a partner or family:

- https://ind.nl/en/residence-permits/family-and-partner
- https://ind.nl/en/residence-permits/family-and-partner/residence-permit-for-partner
- https://ind.nl/en/independent-sustainable-and-sufficient-income
- https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad

IND residence-permit path:

- https://ind.nl/en/residence-permits
- https://ind.nl/en/apply-for-mvv-and-residence-permit-from-abroad
- https://ind.nl/en/applied-for-a-residence-permit-what-happens-next

Urgent help, when that collection is built: police emergency 112 and non-emergency 0900-8844 are on https://www.politie.nl/en/information/i-live-in-the-netherlands-and-i-want-to-report-a-crime.html. The after-hours doctor is described by the government at https://www.rijksoverheid.nl/vraag-en-antwoord/eerstelijnszorg/huisartsenpost-spoedeisende-hulp (Dutch). Only add scam items that have an official page. Do not invent one.

## Still to do, in this order

One ticket at a time. Each one leaves the app working.

1. Chooser. Done as the landing above. The person may still want header and landing changes. Keep the cards.
2. On each step, show the how-to, the official link, the deadline, and what to bring when those fields exist. The checklist card already shows a deadline and a more-info link. Add `whatToBring`. Do not fill empty Sanity fields with invented text.
3. Store the family-visit timeline.
4. Store the bring-family timeline.
5. Store the one IND timeline.
6. Add a stored map of official URLs onto the existing settle-in step titles. Do not rewrite the Sanity how-tos.
7. Small stored collections: words, urgent help, common scams. Each item needs an official link. The useful-apps list stays.
8. Ticks per timeline. Keep the existing settle-in key so current ticks remain. Other timelines get their own key. On a return visit, the next undone step is at the top and finished steps stay collapsed. Do not reorder the steps.

## Leave for later

- An account
- Origin-country variants, until specific countries are chosen
- Schools, childcare, finding friends, and a Dutch course
- Per-city guides
- A freshness reader that compares stored steps with public official pages and drafts an update for review

## Rules for the next agent

- Content is stored before anyone asks. A request only selects stored data.
- Every practical claim points at an official source. Do not invent statistics.
- Do not use the unused personalization wizard as the front door.
- Do not generate a timeline, article, or step at the moment someone asks.
- The person wants to judge the UI locally. Change the header and landing if they ask. Leave the insight cards and the timeline example card unless they say otherwise.
