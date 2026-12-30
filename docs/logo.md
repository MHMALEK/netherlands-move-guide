# Logo

A house that is also the letter "h": the chimney is the stem, the roof is the shoulder, the door is the opening.

- Navy `#0b2f6b`, white, and orange `#ff8b3d` for the door only. The same colours as `--head` and `--due`.
- Drawn by hand as SVG in a 512 box. The shape is in `src/components/LogoMark.jsx` and `public/icon.svg`; change both.
- `favicon.svg` and `favicon.ico`: the same shape, larger in its tile, to stay clear at 16 px.
- `icon-maskable-*.png` and `icon-180.png` have square corners on purpose: Android and iPhone cut their own. The shape stays inside Android's safe circle (80% of the width).
- `icon-192.png`, `icon-512.png`: round corners, for places that do not cut.
- `og-image.png`: the picture that shows when someone shares a link.
