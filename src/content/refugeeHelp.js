/**
 * A link to one RefugeeHelp article, a site of the Dutch Council for Refugees (VluchtelingenWerk Nederland).
 * It has the same article number in English and Persian, so Persian readers land on a Persian page.
 */
export const refugeeHelp = (number, en, fa) => ({
  url: {
    en: `https://www.refugeehelp.nl/en/status-holder/article/${number}`,
    fa: `https://www.refugeehelp.nl/fa/status-holder/article/${number}`,
  },
  title: { en: `${en} (RefugeeHelp)`, fa: `${fa} (به فارسی)` },
})
