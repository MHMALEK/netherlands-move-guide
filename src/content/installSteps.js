/**
 * How to put the site on a home screen. Checked on 2026-12-29:
 * https://support.apple.com/guide/iphone/iphea86e5236/ios
 * https://support.google.com/chrome/answer/9658361
 */
export const INSTALL_STEPS = {
  iphone: {
    title: 'On an iPhone or iPad',
    steps: [
      { text: 'Open www.hometo.nl in Safari.' },
      { text: 'Tap Share. If you do not see it, tap the button with three dots first.', icon: 'share' },
      { text: 'Scroll down and tap “Add to Home Screen”.', icon: 'add' },
      { text: 'Leave “Open as Web App” on, and tap Add.' },
    ],
    note: 'The app starts empty. Ticks and dates you already saved in Safari stay in Safari, because Apple keeps the two apart.',
  },
  android: {
    title: 'On an Android phone',
    steps: [
      { text: 'Open www.hometo.nl in Chrome.' },
      { text: 'Tap the three dots at the top right.', icon: 'more' },
      { text: 'Tap “Install and create shortcut” or “Add to Home screen”, then Install.', icon: 'add' },
    ],
    note: '',
  },
}

/** Which steps come first. An iPad says it is a Mac, but a Mac has no touch screen. */
export function phoneKind({ userAgent = '', maxTouchPoints = 0 }) {
  if (/iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1)) return 'iphone'
  if (/Android/.test(userAgent)) return 'android'
  return null
}
