/**
 * The articles, in the order the site shows them. One file per article, English and Persian side by side.
 * Pages load this file on demand (see `useArticles`), so it does not make the first visit heavier.
 *
 * An article: { slug, checked, figures, title, summary, short, read, also, sections }.
 *   `checked`  the day every official page in it was last read. Update it only after reading them all again.
 *   `figures`  the year its amounts are for. Only for an article that is about amounts: they have to be looked up every year.
 *   `summary`  one sentence, shown in the list and under the title.
 *   `short`    the points someone needs who reads nothing else.
 *   `read`     the best pages about the whole subject elsewhere, `{ url, title }`. Where a good page exists, link to it
 *              and keep our own text to what someone needs to act.
 *   `check`    a page of this site with questions that gives a personal answer, `{ href, title }`. Shown under the short version.
 *   `also`     other words people search for it, in both languages.
 * A section: { id, title, text, steps, points, links, see }.
 *   `text` paragraphs, `steps` numbered, `points` with bullets. Each is `{ en: [], fa: [] }` with as many lines in both.
 *   `links` official pages, `{ url, title }`. `url` can be `{ en, fa }` when the page exists in Persian. A section without one has to have a `see`.
 *   `see`   pages of this site, `{ href, title }`, with the address without `/fa`.
 * Plain text only, and no amounts of money without `figures`: they change, and the official page has them.
 */
import startBusiness from './start-business.js'
import contracts from './work-contracts.js'
import diploma from './foreign-diploma.js'
import driving from './driving.js'
import exchangeLicence from './exchange-driving-licence.js'
import dutchLicence from './get-dutch-driving-licence.js'
import family from './family-and-marriage.js'
import rules from './dutch-rules.js'
import culture from './culture-and-daily-life.js'
import makeFriends from './make-friends.js'
import findJob from './find-a-job.js'
import home from './finding-first-home-netherlands.js'
import nationality from './dutch-passport-and-nationality.js'
import permitProblems from './problems-with-your-permit.js'
import losingJob from './losing-your-job.js'
import buying from './buying-a-home.js'
import rentingRights from './renting-rights-and-contracts.js'
import permits from './understanding-dutch-immigration-process.js'
import school from './dutch-education-system-explained.js'
import childcare from './childcare-and-costs.js'
import newToDutch from './child-new-to-dutch-school.js'
import secondary from './primary-to-secondary-school.js'
import taxes from './taxes.js'
import costOfLiving from './cost-of-living.js'
import allowances from './which-allowances.js'
import payBack from './allowance-pay-back.js'
import debts from './bills-and-debts.js'
import whoIsWho from './who-is-who.js'
import work from './working-netherlands-complete-guide.js'
import learnDutch from './learn-dutch.js'
import mustIntegrate from './do-i-have-to-integrate.js'
import integrationExam from './integration-exam.js'
import examAbroad from './integration-exam-abroad.js'
import healthInsurance from './health-insurance-explained.js'
import gp from './gp-not-taken-seriously.js'
import urgentCare from './urgent-medical-help.js'
import dentist from './dentist-medicines-glasses.js'
import pregnancy from './pregnancy-and-birth.js'
import mentalHealth from './mental-health.js'

export const ARTICLES = [
  permits,
  permitProblems,
  nationality,
  learnDutch,
  mustIntegrate,
  integrationExam,
  examAbroad,
  home,
  rentingRights,
  buying,
  findJob,
  diploma,
  contracts,
  work,
  losingJob,
  startBusiness,
  healthInsurance,
  gp,
  urgentCare,
  dentist,
  pregnancy,
  mentalHealth,
  costOfLiving,
  allowances,
  payBack,
  debts,
  taxes,
  exchangeLicence,
  dutchLicence,
  driving,
  family,
  rules,
  whoIsWho,
  culture,
  makeFriends,
  school, childcare, newToDutch, secondary,
]
