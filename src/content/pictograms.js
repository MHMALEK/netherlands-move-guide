/**
 * The pictures of the site, drawn in the shapes of the logo: solid, rounded, and one part in the orange of its door.
 * Each is a list of shapes in a 48 box. The rules are in docs/icons.md.
 *
 * r: [x, y, width, height, corner], c: [x, y, radius], p: a filled path, s: a line `[path, width]`.
 * Colours: b blue, d navy, l light blue, w white, o orange.
 */
const r = (color, x, y, width, height, corner = 0) => ({ kind: 'r', color, x, y, width, height, corner })
const c = (color, x, y, radius) => ({ kind: 'c', color, x, y, radius })
const p = (color, d) => ({ kind: 'p', color, d })
const s = (color, d, width = 3) => ({ kind: 's', color, d, width })

const HOUSE = 'M24 5.5 42 20v19a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V20Z'
const SMALL_HOUSE = 'M24 12 38 23.5V40a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3V23.5Z'
const SHIELD = 'M24 4.5 41 10.500v11.500c0 10.5-6.8 18-17 21.500C13.8 40 7 32.5 7 22V10.500Z'
const HEART = 'M24 41C12 33 5.5 26.5 5.5 18.500a9.5 9.5 0 0 1 18.5-3.2 9.5 9.5 0 0 1 18.5 3.200C42.5 26.5 36 33 24 41Z'
const PAGE = 'M12 5h16l10 10v24a4 4 0 0 1-4 4H12a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Z'
const HANDSET =
  'M14.5 6.5 19 7.200a3 3 0 0 1 2.5 2.500l.8 5a3 3 0 0 1-1.2 2.900l-2.6 1.900a22 22 0 0 0 10 10l1.9-2.600a3 3 0 0 1 2.9-1.200l5 .8a3 3 0 0 1 2.5 2.500l.7 4.500a4 4 0 0 1-4 4.500C20.5 38 10 27.5 10 10.500a4 4 0 0 1 4.5-4Z'

export const PICTOGRAMS = {
  // Pages
  phone: [p('b', HANDSET), s('o', 'M28 7.500A12.5 12.5 0 0 1 40.5 20', 3.5), s('l', 'M28 14a6 6 0 0 1 6 6', 3.5)],
  timeline: [s('l', 'M11 9v30', 4), c('b', 11, 9, 5.5), c('b', 11, 24, 5.5), c('o', 11, 39, 5.5), r('b', 21, 4.5, 23, 9, 3), r('d', 21, 19.5, 17, 9, 3), r('b', 21, 34.5, 23, 9, 3)],
  letter: [p('d', 'M5 20 24 6l19 14v4H5Z'), r('w', 10, 11, 28, 24, 2), s('l', 'M16 17.500h16M16 23h10', 2.5), c('o', 35, 13, 6), p('b', 'M5 20.5 24 33l19-12.500V39a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z')],
  say: [p('b', 'M8 6h26a5 5 0 0 1 5 5v15a5 5 0 0 1-5 5H20l-9 8v-8H8a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5Z'), s('w', 'M11 14.500h20M11 22h11', 3), p('d', 'M41.5 18.500a3.2 3.2 0 0 1 4.6 4.500l-2.300 2.300-4.600-4.500Z'), p('o', 'M37.500 22.500l4.600 4.500L29 40.500 23 42l1.300-6Z')],
  words: [p('l', 'M22 17h18a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4v5l-6-5H22a4 4 0 0 1-4-4V21a4 4 0 0 1 4-4Z'), p('b', 'M8 5h20a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H16l-6 6v-6H8a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4Z'), s('w', 'M13 21l5-11 5 11M15 17.500h6', 2.6), c('o', 37.5, 32.5, 2.6)],
  police: [p('b', SHIELD), p('o', 'M24 12l3.500 7.300 8 1-5.900 5.500 1.500 7.900-7.100-3.900-7.100 3.900 1.500-7.900-5.900-5.500 8-1Z')],
  bulb: [c('l', 24, 20, 15.5), p('b', 'M24 7.500A12.5 12.5 0 0 0 16.5 30c1.2 1 1.5 2.2 1.5 4h12c0-1.8.3-3 1.5-4A12.5 12.5 0 0 0 24 7.500Z'), s('o', 'M20 20l4 4 4-4M24 24v9', 2.6), r('d', 18, 35.5, 12, 3.5, 1.7), r('d', 20, 40.5, 8, 3.5, 1.7)],
  help: [c('b', 15, 12.5, 7), c('l', 34, 14, 6), p('b', 'M3.5 38V32A11.5 11.5 0 0 1 26.5 32v6a3 3 0 0 1-3 3h-17a3 3 0 0 1-3-3Z'), p('l', 'M29.5 41h12a3 3 0 0 0 3-3v-5a10.5 10.5 0 0 0-16.5-8.700A15 15 0 0 1 30 32v6c0 1-.2 2-.5 3Z'), p('o', 'M15 37.500c-4-2.7-6-4.8-6-7.300a3.2 3.2 0 0 1 6-1.5 3.2 3.2 0 0 1 6 1.500c0 2.5-2 4.6-6 7.300Z')],
  scam: [p('b', SHIELD), p('d', 'M24 4.5 41 10.500v11.500c0 10.5-6.8 18-17 21.500Z'), r('w', 21.7, 13, 4.6, 14, 2.3), c('o', 24, 33, 3)],
  apps: [r('d', 12, 3.5, 24, 41, 5), r('w', 15, 9, 18, 28, 2), r('b', 17.5, 12, 5.5, 5.5, 1.7), r('l', 25, 12, 5.5, 5.5, 1.7), r('l', 17.5, 20, 5.5, 5.5, 1.7), r('o', 25, 20, 5.5, 5.5, 1.7), r('b', 17.5, 28, 5.5, 5.5, 1.7), r('l', 25, 28, 5.5, 5.5, 1.7), r('w', 21, 40, 6, 2, 1)],
  websites: [r('b', 4, 8, 40, 32, 5), p('d', 'M9 8h30a5 5 0 0 1 5 5v3H4v-3a5 5 0 0 1 5-5Z'), c('o', 10, 12, 1.7), c('w', 15.5, 12, 1.7), r('w', 9, 21, 13, 14, 2), s('l', 'M27 23h12M27 28h12M27 33h7', 2.8)],
  government: [p('b', 'M24 4 43 15v4H5v-4Z'), c('o', 24, 12.8, 2.8), r('l', 9, 21, 5.5, 15, 1), r('l', 21.250, 21, 5.5, 15, 1), r('l', 33.5, 21, 5.5, 15, 1), r('d', 5, 37.5, 38, 6, 2)],
  articles: [r('l', 12, 9, 32, 33, 4), r('b', 4, 6, 33, 36, 4), r('o', 9, 11.5, 23, 4, 1.5), r('w', 9, 20, 10, 9, 1.5), s('w', 'M23.5 21.500h8M23.5 27.500h8M10.5 34.500h21', 2.6)],
  shared: [p('l', 'M20 3h20a5 5 0 0 1 5 5v15a5 5 0 0 1-5 5H20a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Z'), p('b', 'M8 11h25a5 5 0 0 1 5 5v17a5 5 0 0 1-5 5H20l-8 7v-7H8a5 5 0 0 1-5-5V16a5 5 0 0 1 5-5Z'), p('o', 'M20.5 33c-6-3.900-8.500-6.800-8.500-10.200a4.500 4.500 0 0 1 8.500-2 4.500 4.500 0 0 1 8.500 2c0 3.400-2.500 6.300-8.500 10.200Z')],
  install: [r('d', 12, 3.5, 24, 41, 5), r('w', 15, 9, 18, 28, 2), p('b', 'M24 13l7 6v9a1.5 1.5 0 0 1-1.5 1.500h-11A1.5 1.5 0 0 1 17 28v-9Z'), p('o', 'M22 29.500V25a2 2 0 0 1 4 0v4.500Z'), r('w', 21, 40, 6, 2, 1)],
  privacy: [s('d', 'M15 22v-6a9 9 0 0 1 18 0v6', 4.5), r('b', 7, 20, 34, 24, 5), c('o', 24, 29.5, 3.7), r('o', 22.2, 30, 3.6, 8, 1.8)],

  // Why someone comes, and the plans
  work: [s('d', 'M17 14v-3a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3', 3.5), r('b', 4, 13, 40, 28, 5), p('d', 'M4 18a5 5 0 0 1 5-5h30a5 5 0 0 1 5 5v4L24 28 4 22Z'), r('o', 20.5, 23.5, 7, 8, 2)],
  study: [p('l', 'M12 22h24v12c-3 4-7 5.5-12 5.500S15 38 12 34Z'), p('b', 'M24 8 46 18.5 24 29 2 18.500Z'), s('d', 'M24 18.5 40.5 22v10', 2.4), c('o', 40.5, 35, 3.5)],
  partner: [c('b', 14.5, 13, 7), c('d', 33.5, 13, 7), p('b', 'M3 39v-5a11.5 11.5 0 0 1 21-6.500V42H6a3 3 0 0 1-3-3Z'), p('d', 'M45 39v-5a11.5 11.5 0 0 0-21-6.500V42h18a3 3 0 0 0 3-3Z'), p('o', 'M24 39c-5-3.3-7.5-6-7.5-9a4 4 0 0 1 7.5-2 4 4 0 0 1 7.5 2c0 3-2.5 5.7-7.5 9Z')],
  asylum: [p('b', SHIELD), p('w', 'M24 14 35 23v10l-11 6-11-6V23Z'), p('o', 'M20.5 36.500V29a3.5 3.5 0 0 1 7 0v7.500L24 39Z')],
  compass: [c('b', 24, 24, 19.5), c('w', 24, 24, 14), p('o', 'M32 16 27 27l-6-6Z'), p('d', 'M16 32 21 21l6 6Z')],
  calendar: [r('b', 5, 8, 38, 35, 5), p('d', 'M10 8h28a5 5 0 0 1 5 5v5H5v-5a5 5 0 0 1 5-5Z'), s('l', 'M15 5v7M33 5v7', 3.5), r('w', 10.5, 23, 6.5, 6, 1.5), r('w', 20.750, 23, 6.5, 6, 1.5), r('w', 31, 23, 6.5, 6, 1.5), r('w', 10.5, 32, 6.5, 6, 1.5), r('o', 20.750, 32, 6.5, 6, 1.5)],
  suitcase: [s('d', 'M18 13V8.500A3 3 0 0 1 21 5.500h6a3 3 0 0 1 3 3V13', 3.5), r('b', 7, 12, 34, 28, 5), r('d', 14, 12, 4, 28), r('d', 30, 12, 4, 28), c('d', 14, 42, 2.5), c('d', 34, 42, 2.5), r('o', 20.5, 22, 7, 8, 2)],
  arrived: [p('b', 'M24 3.500A15.5 15.5 0 0 1 39.5 19c0 10-9 17-15.5 23.500C17.5 36 8.5 29 8.5 19A15.5 15.5 0 0 1 24 3.500Z'), p('w', 'M24 10 33 17.500v9a1.5 1.5 0 0 1-1.5 1.500h-15a1.5 1.5 0 0 1-1.5-1.500v-9Z'), p('o', 'M21.3 28v-5a2.7 2.7 0 0 1 5.4 0v5Z')],
  permit: [r('b', 3, 9, 42, 30, 5), r('w', 8, 15, 13, 18, 2), c('d', 14.5, 21, 3.2), p('d', 'M9.5 31a5 5 0 0 1 10 0v2h-10Z'), s('l', 'M26.5 17.500h13M26.5 24h13', 3), r('o', 25, 29, 9, 4.5, 1.5)],
  passport: [r('b', 8, 4, 32, 40, 5), p('d', 'M13 4h2v40h-2a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z'), c('w', 27.5, 19, 8.5), s('b', 'M19 19h17M27.5 10.5c-5 5-5 12 0 17M27.5 10.5c5 5 5 12 0 17', 2), r('o', 20.5, 33, 14, 4.5, 1.7)],
  visit: [s('d', 'M29 23v-3a2.5 2.5 0 0 1 2.5-2.500h5A2.5 2.5 0 0 1 39 20v3', 3), c('b', 14, 11.5, 7), p('b', 'M3.5 41V31.500a10.5 10.5 0 0 1 21 0V41a2 2 0 0 1-2 2h-17a2 2 0 0 1-2-2Z'), r('l', 23, 22.5, 22, 20.5, 4), r('o', 31, 29.5, 6, 6, 1.7)],
  family: [p('b', HOUSE), p('o', 'M24 37c-7-4.6-10.5-8.3-10.5-12.700a5.5 5.5 0 0 1 10.5-2.3 5.5 5.5 0 0 1 10.5 2.300C34.5 28.7 31 32.4 24 37Z')],
  route: [s('l', 'M12 36h20a7 7 0 0 0 0-14H17a7 7 0 0 1 0-14h12', 5), c('b', 11, 36, 7), c('w', 11, 36, 2.7), p('o', 'M37 2a7.5 7.5 0 0 1 7.5 7.500c0 4.5-4 8-7.5 11.5-3.5-3.5-7.5-7-7.5-11.500A7.5 7.5 0 0 1 37 2Z'), c('w', 37, 9.5, 2.7)],

  // What people look up
  townhall: [r('d', 20, 4, 8, 14, 1), r('o', 28, 4, 9, 6, 1), p('b', 'M24 11 42 22v18a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V22Z'), r('w', 11.5, 26, 5.5, 6, 1), r('w', 31, 26, 5.5, 6, 1), p('w', 'M19.5 43V32.500a4.5 4.5 0 0 1 9 0V43Z')],
  bsn: [r('l', 5, 7, 38, 34, 5), p('b', 'M10 7h28a5 5 0 0 1 5 5v6H5v-6a5 5 0 0 1 5-5Z'), s('w', 'M12 12.500h14', 3), s('d', 'M13 25v9M20.3 25v9M27.7 25v9', 3.5), s('o', 'M35 25v9', 3.5)],
  digid: [r('d', 9, 3.5, 26, 41, 5), r('w', 12.5, 9, 19, 28, 2), s('b', 'M27 26v-5a6.5 6.5 0 0 1 13 0v5', 3.5), r('b', 22.5, 24.5, 22, 17, 4), c('o', 33.5, 33, 3.5)],
  insurance: [p('b', SHIELD), p('w', 'M20.5 13h7v7.500H35v7h-7.500V35h-7v-7.500H13v-7h7.500Z'), c('o', 24, 24, 3)],
  doctor: [s('b', 'M11 6v12a9 9 0 0 0 18 0V6', 4), s('b', 'M20 27v5a9.5 9.5 0 0 0 19 0v-4', 4), s('d', 'M8.5 6H13M27 6h4.5', 4), c('d', 39, 23, 6), c('o', 39, 23, 2.7)],
  card: [r('b', 3, 9, 42, 30, 5), r('d', 3, 15, 42, 7), r('o', 8, 28, 9, 6, 1.7), s('l', 'M24 31h15', 3)],
  key: [c('b', 15.5, 24, 11.5), c('w', 15.5, 24, 4.5), p('b', 'M25 20.500h19a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H25Z'), r('d', 33, 25, 4.5, 9, 1.5), r('o', 40, 25, 4.5, 7, 1.5)],
  tram: [s('d', 'M18 3.500h12M24 3.500V9', 3), r('b', 9, 8, 30, 32, 6), r('w', 13, 14, 22, 12, 2), r('d', 23, 14, 2, 12), c('o', 15.5, 33, 2.8), c('o', 32.5, 33, 2.8), s('d', 'M14 40l-4 4.500M34 40l4 4.5', 3)],
  bike: [c('b', 11.5, 31, 8.5), c('w', 11.5, 31, 5), c('b', 36.5, 31, 8.5), c('w', 36.5, 31, 5), s('d', 'M11.5 31 18 17h14l4.5 14M18 17l7 14 7-14M11.5 31H25M32 17l-1.5-5h5', 2.7), s('o', 'M14 14h8', 4)],

  // Things apps do, and subjects
  route_plan: [p('l', 'M4 12l13-5 14 5 13-5v29l-13 5-14-5-13 5Z'), p('b', 'M17 7l14 5v29l-14-5Z'), s('w', 'M22 27l4 4', 2.6), p('o', 'M35 9a7 7 0 0 1 7 7c0 4-3.5 7-7 10.5-3.5-3.5-7-6.5-7-10.500a7 7 0 0 1 7-7Z'), c('w', 35, 16, 2.5)],
  contactless: [r('b', 3, 14, 29, 26, 4.5), r('d', 3, 19, 29, 5.5), r('w', 8, 30, 8, 5, 1.5), s('o', 'M35 12a13 13 0 0 1 0 14M40.5 7.500a20 20 0 0 1 0 23', 3.4)],
  taxi: [r('o', 18, 5, 12, 7, 2), p('d', 'M14 12h20a4 4 0 0 1 3.7 2.500L41 23H7l3.3-8.500A4 4 0 0 1 14 12Z'), r('b', 4, 21, 40, 16, 4), p('w', 'M15 15h7.500v6.500H12ZM25.5 15H33l3 6.500H25.500Z'), c('w', 11.5, 28.5, 2.7), c('w', 36.5, 28.5, 2.7), r('d', 7, 35, 8, 7, 2), r('d', 33, 35, 8, 7, 2)],
  parking: [r('b', 6, 4, 36, 36, 6), s('w', 'M18.5 31V13h7a5.8 5.8 0 0 1 0 11.600h-7', 4.5), r('o', 21, 40, 6, 5, 1)],
  request: [p('b', 'M9 6h30a5 5 0 0 1 5 5v19a5 5 0 0 1-5 5H23l-9 8v-8H9a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5Z'), c('o', 24, 20.5, 9.5), s('w', 'M28 16.500a5 5 0 1 0 0 8M17.8 19.300h6.500M17.8 22h6.5', 2)],
  webshop: [r('l', 4, 6, 40, 27, 4), r('d', 16, 38, 16, 4, 2), r('d', 21, 32, 6, 8), r('w', 8, 10, 32, 19, 1.5), s('b', 'M13 14h3l2.5 9.500H32L34.5 16H17', 2.6), c('o', 20, 26.5, 1.9), c('o', 30.5, 26.5, 1.9)],
  mailbox: [r('d', 21, 30, 6, 14, 1), p('l', 'M13 10h22a9 9 0 0 1 9 9v13H22V19a9 9 0 0 0-9-9Z'), p('b', 'M13 10a9 9 0 0 1 9 9v13H4V19a9 9 0 0 1 9-9Z'), s('w', 'M9 21h8', 3), s('o', 'M34 21V8h7', 3.6)],
  tax: [p('b', PAGE), p('l', 'M28 5v6a4 4 0 0 0 4 4h6Z'), s('w', 'M17 35 29 22', 3), c('o', 17.5, 23.5, 3), c('o', 28.5, 34, 3)],
  star: [p('b', HEART), p('o', 'M24 13l3 6.3 6.8.9-5 4.7 1.3 6.800L24 28.400l-6.1 3.3 1.3-6.8-5-4.7 6.8-.9Z')],
  house: [p('b', HOUSE), r('w', 12, 22, 8, 8, 1.5), p('o', 'M26 43V30a5 5 0 0 1 10 0v13Z')],
  room: [s('d', 'M5 11v31M43 27v15', 4), r('l', 9, 20, 11, 9, 3.5), p('b', 'M5 28h33a5 5 0 0 1 5 5v4H5Z'), p('o', 'M31 6h7l3 8H28Z'), s('d', 'M34.5 1.500V6', 2.5)],
  rent_check: [p('b', SMALL_HOUSE), s('l', 'M6 22 24 7l18 15', 4), c('o', 35, 34, 9.5), s('w', 'M30.8 34l3 3 5.2-5.7', 2.7)],
  law: [s('d', 'M24 6v34M10 13h28', 3.5), p('b', 'M2 27 10 13l8 14a8 7 0 0 1-16 0ZM30 27l8-14 8 14a8 7 0 0 1-16 0Z'), r('d', 14, 39, 20, 4.5, 2), c('o', 24, 7.5, 4), p('w', 'M6.5 25 10 18.5 13.5 25ZM34.5 25 38 18.5 41.5 25Z')],
  basket: [s('d', 'M14 21 20 7M34 21 28 7', 3.5), p('b', 'M7 23h34l-3.5 17a4 4 0 0 1-4 3h-19a4 4 0 0 1-4-3Z'), r('d', 3.5, 18.5, 41, 7, 3), s('w', 'M17.5 31v6M30.5 31v6', 3), s('o', 'M24 31v6', 3)],
  delivery: [r('b', 2, 11, 27, 24, 4), p('d', 'M29 18h8a4 4 0 0 1 3.3 1.700l5 7a4 4 0 0 1 .7 2.300V35H29Z'), p('w', 'M33 22h4l4 6h-8Z'), c('d', 12, 36.5, 6), c('w', 12, 36.5, 2.3), c('d', 36, 36.5, 6), c('w', 36, 36.5, 2.3), r('o', 10.5, 17, 10, 8, 1.7)],
  tag: [p('b', 'M8 6h15a5 5 0 0 1 3.5 1.500l16 16a4 4 0 0 1 0 5.700L29.2 42.500a4 4 0 0 1-5.7 0l-16-16A5 5 0 0 1 6 23V8a2 2 0 0 1 2-2Z'), c('w', 14.5, 14.5, 3.5), s('o', 'M22 28l6-6M27 33l6-6', 3)],
  bag: [s('d', 'M16.5 18v-5.500a7.5 7.5 0 0 1 15 0V18', 3.5), p('b', 'M8 15h32l2.5 24.500a4 4 0 0 1-4 4h-29a4 4 0 0 1-4-4Z'), s('o', 'M16.5 23a7.5 7.5 0 0 0 15 0', 3.5)],
  parcel: [r('b', 5, 16, 38, 27, 4), p('l', 'M11 6h26a3 3 0 0 1 2.6 1.500L43 17H5l3.4-9.500A3 3 0 0 1 11 6Z'), p('o', 'M20.5 6h7L29 17v8l-5-3-5 3v-8Z'), s('w', 'M28 36h9', 3)],
  weather: [c('o', 32, 16, 9.5), p('b', 'M14 39a10 10 0 0 1-1.3-19.900A12 12 0 0 1 35.8 22 8.6 8.6 0 0 1 35 39Z'), s('w', 'M17 32h13', 3)],
  health: [p('b', HEART), s('w', 'M12 23h6l3-6 5 12 3-6h7', 3), c('o', 36, 23, 2.7)],
  energy: [c('b', 24, 24, 20), p('o', 'M27.5 8.5 13 27h9l-2 12.500L35 21h-9Z')],
  food: [c('l', 24, 24, 13), c('w', 24, 24, 8), s('d', 'M6 7v9a3.5 3.5 0 0 0 7 0V7M9.5 7v34', 2.8), p('b', 'M38 6c4 3 5.5 9 5.5 19H40v16h-4V8a2 2 0 0 1 2-2Z'), c('o', 24, 24, 3.7)],
  people: [c('l', 11, 16, 5.5), c('l', 37, 16, 5.5), p('l', 'M2 38v-5a9 9 0 0 1 18 0v5ZM28 38v-5a9 9 0 0 1 18 0v5Z'), c('b', 24, 13.5, 7.5), p('b', 'M11.5 42v-6.500a12.5 12.5 0 0 1 25 0V42a1.5 1.5 0 0 1-1.5 1.500H13a1.5 1.5 0 0 1-1.5-1.500Z'), r('o', 20.5, 32, 7, 6, 1.7)],
  documents: [r('l', 13, 4, 28, 35, 4), p('b', 'M10 9h16l9 9v22a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V13a4 4 0 0 1 4-4Z'), s('w', 'M13 22h14M13 28.500h14', 2.8), s('o', 'M13 35.500h7', 3)],
  wait: [r('d', 9, 4, 30, 6, 2.5), r('d', 9, 38, 30, 6, 2.5), p('l', 'M13 10h22c0 8-5 11-8 14 3 3 8 6 8 14H13c0-8 5-11 8-14-3-3-8-6-8-14Z'), p('b', 'M17 15.500h14c-1.2 3.5-4.5 5.5-7 8-2.5-2.5-5.8-4.5-7-8Z'), p('o', 'M16 38c.7-4 4-6.5 8-9 4 2.5 7.3 5 8 9Z')],
  windmill: [p('b', 'M18 21h12l4 22H14Z'), p('o', 'M21 43v-6a3 3 0 0 1 6 0v6Z'), p('d', 'M17 22a7 7 0 0 1 14 0Z'), s('l', 'M11 7l26 24M37 7 11 31', 4.5), c('d', 24, 19, 3)],
  canal_houses: [p('b', 'M4 34V16h3v-4h3V8h4v4h3v4h3v18Z'), p('d', 'M18 34V13l6-7 6 7v21Z'), p('b', 'M30 34V18c0-5 3-8 7-8s7 3 7 8v16Z'), r('w', 9, 19, 5, 6, 1), r('w', 21.5, 15, 5, 6, 1), r('w', 34.5, 18, 5, 6, 1), r('o', 21.5, 26, 5, 8, 1), s('l', 'M4 40c3.500-3 6.500-3 10 0s6.500 3 10 0 6.500-3 10 0 6.500 3 10 0', 3.5)],
  tulip: [s('d', 'M24 24v19', 3.5), p('b', 'M23 43C12 42 8 35 8 27c8 1 14 6 15 16ZM25 43c11-1 15-8 15-16-8 1-14 6-15 16Z'), p('o', 'M13 7l6 5 5-8 5 8 6-5v10a11 11 0 0 1-22 0Z')],
  painting: [s('d', 'M15 13 24 4l9 9', 3), r('b', 4, 12, 40, 31, 4), r('w', 9, 17, 30, 21, 1.5), c('o', 31, 24, 3.5), p('l', 'M9 38V33l9-9 11 14ZM25 33l5-4 9 7v2H29Z')],
  question: [p('b', 'M9 5h30a5 5 0 0 1 5 5v21a5 5 0 0 1-5 5H27l-9 8v-8H9a5 5 0 0 1-5-5V10a5 5 0 0 1 5-5Z'), s('w', 'M18.5 16a5.5 5.5 0 1 1 8.5 4.600c-1.8 1.2-3 2-3 4', 3.6), c('o', 24, 30, 2.6)],
}

/** The picture of each page in `USEFUL_PAGES`, by its id. */
export const PAGE_PICTURES = {
  'urgent-help': 'phone',
  how: 'question',
  timeline: 'timeline',
  letters: 'letter',
  say: 'say',
  words: 'words',
  tips: 'bulb',
  scams: 'scam',
  help: 'help',
  apps: 'apps',
  explore: 'windmill',
  websites: 'websites',
  government: 'government',
  articles: 'articles',
  shared: 'shared',
}

/** Each plan in `LISTS`, and each choice on Home, by its id. */
export const PLAN_PICTURES = {
  'settle-in': 'compass',
  work: 'work',
  study: 'study',
  partner: 'partner',
  asylum: 'asylum',
  arrived: 'arrived',
  ind: 'permit',
  permits: 'permit',
  stay: 'passport',
  housing: 'house',
  job: 'work',
  dutch: 'say',
  'family-visit': 'visit',
  'bring-family': 'family',
}

/** The steps with a page of their own, by the slug in `taskNames.js`. */
export const TOPIC_PICTURES = {
  municipality: 'townhall',
  bsn: 'bsn',
  digid: 'digid',
  'health-insurance': 'insurance',
  doctor: 'doctor',
  bank: 'card',
  housing: 'key',
  transport: 'tram',
}

const APP_GROUP_PICTURES = {
  'getting-around': 'tram',
  money: 'card',
  official: 'digid',
  health: 'health',
  home: 'key',
  'energy-internet': 'energy',
  food: 'basket',
  shopping: 'bag',
  'post-moving': 'parcel',
  'safety-language': 'words',
  people: 'people',
  news: 'articles',
}

/** What an app is for. An app that is not here gets its first letter: six bank cards in a row tell nobody anything. */
const APP_PICTURES = {
  ns: 'tram',
  digid: 'digid',
  'albert-heijn': 'basket',
  bol: 'bag',
  postnl: 'parcel',
  'google-translate': 'words',
  9292: 'route_plan',
  ovpay: 'contactless',
  bolt: 'taxi',
  easypark: 'parking',
  tikkie: 'request',
  ideal: 'webshop',
  mijnoverheid: 'mailbox',
  belastingdienst: 'tax',
  ind: 'permit',
  gemeente: 'townhall',
  thuisarts: 'doctor',
  zorgkaart: 'star',
  independer: 'insurance',
  insurers: 'insurance',
  pararius: 'house',
  funda: 'house',
  kamernet: 'room',
  'facebook-housing': 'people',
  'rent-check': 'rent_check',
  woon: 'law',
  'juridisch-loket': 'law',
  picnic: 'delivery',
  marktplaats: 'tag',
  '112nl': 'phone',
  knmi: 'weather',
}

/** `{ picture }` or `{ letter }`, for `Entry`. */
export function appLook({ id, title = '' }) {
  return APP_PICTURES[id] ? { picture: APP_PICTURES[id] } : { letter: title.match(/[\p{L}\p{N}]/u)?.[0] ?? '' }
}

export const appGroupPicture = (groupId) => APP_GROUP_PICTURES[groupId] ?? 'apps'

/** The groups inside everyday questions, words, tips, places, letters and free help. */
export const SUBJECT_PICTURES = {
  letters: 'letter',
  government: 'government',
  health: 'health',
  home: 'key',
  work: 'work',
  daily: 'tram',
  money: 'card',
  travel: 'bike',
  shops: 'basket',
  safety: 'scam',
  bills: 'energy',
  legal: 'law',
  refugees: 'asylum',
  dutch: 'words',
  renting: 'key',
  care: 'doctor',
  newcomers: 'question',
  start: 'arrived',
  family: 'family',
  papers: 'permit',
  cities: 'canal_houses',
  outdoors: 'tulip',
  museums: 'painting',
  residents: 'star',
  facts: 'bulb',
}

/** The picture next to a search result, by its type. */
export const RESULT_PICTURES = { ...PAGE_PICTURES, urgent: 'phone', howto: 'question', plans: 'compass', tasks: 'route' }
