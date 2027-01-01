/** Search over everything the site has stored. An entry: { type, id, title, text, href }. */
const MAX_PER_TYPE = 6

/**
 * The same word, however it was typed: without accents and capitals, and for Persian without vowel marks and
 * half spaces, with one kind of ye, kaf and he, and with Latin digits.
 */
export function plain(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u200c\u0640\u2066\u2069]/g, '')
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[ةەۀ]/g, 'ه')
    .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
}

/** Words that are in every question and say nothing about what someone looks for. */
const FILLER = new Set(
  plain(`
    a an the i im my me we our you your it is am are be do does did can could should would will how what where when who which why
    to for of in on at with from and or if get find need want have has there this that about please help
    netherlands holland nl here new now go make take use dont not cannot cant near nearby
    چطور چطوری چگونه چجوری چه جوری چی چیست کجا کی کدام آیا از به در با برای را رو که و یا یک یه من ما این آن
    می‌توانم میتونم نمی‌توانم نمیتونم می‌شود میشه باید می‌خواهم میخوام لازم دارم دارد است هست هستم کنم بکنم کنیم کردن کرد بگیرم گرفتن پیدا هلند لطفا نزدیک نزدیکم
  `).split(/\s+/),
)

const wordsOf = (text) => text.split(/[\s.,;:!?؟،؛"'“”«»()/]+/).filter(Boolean)

/** "What do I do" in Persian has the word for "work" in it. */
const withoutWhatToDo = (text) => text.replace(/(^|\s)(چه ?کار|چی ?کار|چکار)(?=\s|$)/g, ' ')

/** What someone looks for. "How do I find a doctor?" is about "doctor". */
export function searchWords(query) {
  const all = wordsOf(withoutWhatToDo(plain(query).replace(/['’]/g, '')))
  const words = all.filter((word) => !FILLER.has(word))
  return [...new Set(words.length ? words : all)]
}

const ENDINGS = ['هایم', 'های', 'هام', 'ها', 'ام', 'ای', 'م']

/** The word itself, or without an ending: "doctors", «دکترم», «خانه‌ام». «بچه‌ام» is «بچه» with «ام», not «بچ» with «هام». */
function forms(word) {
  if (/[a-z]/.test(word)) {
    const stem = word.replace(/(?<=[a-z]{3})(?<!s)s$/, '')
    return stem === word ? [word] : [word, stem]
  }
  const stem = ENDINGS.filter((ending) => word.endsWith(ending)).map((ending) => word.slice(0, -ending.length)).find(({ length }) => length >= 3)
  return stem ? [word, stem] : [word]
}

/** Three letters or fewer are in many words: "ind" is in "find". They count at the start of a word only. */
const isIn = (text, form) => (form.length > 3 ? text.includes(form) : ` ${text}`.includes(` ${form}`))
const has = (text, word) => forms(word).some((form) => isIn(text, form))
const isWordIn = (text, word) => ` ${text} `.includes(` ${word} `)
const spaced = (text) => wordsOf(withoutWhatToDo(plain(text))).join(' ')

/** Whether a text has every word of a question that matters. */
export function hasWords(text, query) {
  const words = searchWords(query)
  const inText = spaced(text)
  return words.every((word) => has(inText, word))
}

/**
 * Results per type, best match first, with the `rank` of the best one and whether its title has a word of the question (`titled`). Types with nothing are left out.
 * When no entry has every word, the entries with the most telling words are given, marked `partial`.
 */
export function searchInfo(entries, query, types, most = MAX_PER_TYPE) {
  if (plain(query).trim().length < 2) return []
  const words = searchWords(query)
  if (!words.length) return []

  const texts = entries.map((entry) => ({ entry, title: spaced(entry.title), text: spaced(`${entry.text ?? ''} ${entry.also ?? ''}`) }))
  // Two letters begin many words: «تب» (fever) begins «تبدیل» (exchange). Once an entry has the word itself, only that counts.
  const whole = new Set(words.filter((word) => word.length <= 2 && texts.some(({ title, text }) => isWordIn(title, word) || isWordIn(text, word))))
  const matches = (text, word) => (whole.has(word) ? isWordIn(text, word) : has(text, word))
  const looked = texts.map(({ entry, title, text }) => {
    const inTitle = words.filter((word) => matches(title, word))
    return { entry, title, inTitle, matched: words.filter((word) => inTitle.includes(word) || matches(text, word)) }
  })

  // A word that few entries have says more than one that is everywhere.
  const weight = Object.fromEntries(
    words.map((word) => [word, Math.log(1 + entries.length / (1 + looked.filter(({ matched }) => matched.includes(word)).length))]),
  )
  const sum = (list) => list.reduce((total, word) => total + weight[word], 0)
  const complete = looked.filter(({ matched }) => matched.length === words.length)
  const best = Math.max(...looked.map(({ matched }) => sum(matched)))
  const partial = complete.length === 0
  const kept = partial ? looked.filter(({ matched }) => matched.length && sum(matched) >= best * 0.7) : complete

  const found = kept
    .map(({ entry, title, inTitle, matched }) => ({
      entry,
      titled: inTitle.length > 0,
      rank: sum(matched) + sum(inTitle) + words.filter((word) => isWordIn(title, word)).length / 2 + (title.startsWith(words[0]) ? 0.5 : 0),
    }))
    .sort((a, b) => b.rank - a.rank)

  return types
    .map((type) => {
      const all = found.filter(({ entry }) => entry.type === type)
      return { type, items: all.slice(0, most).map(({ entry }) => entry), total: all.length, rank: all[0]?.rank ?? 0, titled: all[0]?.titled ?? false, partial }
    })
    .filter((group) => group.total > 0)
}

/** With the word in its title, what answers a question directly goes before the rest, when both match about as well. */
const HEAD_START = { howto: 2, plans: 2, articles: 2, tasks: -1, government: -1, websites: -2, explore: -2, shared: -2 }

/**
 * The groups to show at first and the ones behind "more", both in their own order. Urgent help, and the plan for a
 * sentence, are always among the first. The others are chosen by their best match.
 */
export function firstGroups(groups, most) {
  const scoreOf = ({ type, rank, titled }) => {
    if (type === 'urgent' || rank === undefined) return Infinity
    const start = HEAD_START[type] ?? 0
    return rank + (titled ? start : Math.min(start, 0))
  }
  const chosen = new Set([...groups].sort((a, b) => (scoreOf(a) === scoreOf(b) ? 0 : scoreOf(b) - scoreOf(a))).slice(0, most))
  return { first: groups.filter((group) => chosen.has(group)), rest: groups.filter((group) => !chosen.has(group)) }
}

/** Several plans can have the same step. The first of each title comes before the repeats. */
export function repeatsLast(items) {
  const isFirst = (item, index) => items.findIndex(({ title }) => title === item.title) === index
  return [...items.filter(isFirst), ...items.filter((item, index) => !isFirst(item, index))]
}
