# Pictures and motion

Two kinds of icon, so that people know what they look at:

- **Pictures** (`src/content/pictograms.js`, shown with `Pictogram`) say what something is about: a page, a plan, an app, a subject.
- **Line icons** (`lucide-react`) are for controls: open, close, search, call, leave the site.

## Drawing a picture

- A 48 box, solid shapes with round corners, like the logo.
- Blue `--sign`, navy `--head`, light blue `--sign-light`, white. No other colours.
- One part is orange, as the door of the logo is. Only urgent help is red (`urgent`).
- It must still be clear at 24 px, in the side menu.
- Apps show what the app is for, not its logo. We do not draw other people's logos.
- A new page, plan or app group: add its id to the map at the end of `pictograms.js`.

## The street

`ProgressStreet` is the plan: a house per stage, a window per task, a light for each finished task. Asylum has the plain ring, on purpose.

## Motion

- It answers a tap and shows what changed: opening (`Reveal`), ticking, the line that fills, the picture that moves to its page (`PictureLink`).
- Only the street on Home moves by itself, once per visit.
- Under 300 ms for a tap. `prefers-reduced-motion` turns all of it off, in `src/index.css`.
