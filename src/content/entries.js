import { getTranslation } from '../utils/translations.js'

/** Turns the stored texts into what `Entry` shows, and into what the searches look through. */
const searchText = (item) =>
  [item.also, item.more, item.needs, item.todo, item.meaning, item.stored, ...(item.tips ?? []), ...(item.signs ?? [])]
    .filter(Boolean)
    .join(' ')

const official = (item) => ({ href: item.officialLink.url, title: item.officialLink.title })

export function wordEntry(item, language = 'en') {
  return {
    id: item.id,
    language: item.language ?? 'en',
    title: item.term,
    text: item.meaning,
    also: searchText(item),
    say: item.say,
    more: item.more,
    parts: [{ label: getTranslation(language, 'whatToDo'), body: item.todo, strong: true }],
    links: [official(item)],
    task: item.task,
  }
}

export function tipEntry(item) {
  return {
    id: item.id,
    language: item.language ?? 'en',
    title: item.term,
    text: item.meaning,
    also: searchText(item),
    more: item.more,
    links: [official(item)],
    see: item.see,
    task: item.task,
  }
}

export function scamEntry(item, language = 'en') {
  return {
    id: item.id,
    language: item.language ?? 'en',
    title: item.term,
    text: item.meaning,
    // So that the word "scam" itself finds them.
    also: `${getTranslation(language, 'found_scams')} ${searchText(item)}`,
    more: item.more,
    parts: [
      { label: getTranslation(language, 'howYouNotice'), body: item.signs },
      { label: getTranslation(language, 'whatToDo'), body: item.todo, strong: true },
    ],
    links: [official(item)],
    task: item.task,
  }
}

export function appEntry(app, language = 'en') {
  const source = app.source && app.source.url !== app.href ? [{ href: app.source.url, title: app.source.title }] : []
  return {
    id: app.id,
    language: app.language ?? 'en',
    title: app.title,
    text: app.text,
    also: searchText(app),
    more: app.more,
    parts: [
      { label: getTranslation(language, 'needFirst'), body: app.needs, strong: true },
      { label: getTranslation(language, 'goodToKnow'), body: app.tips },
    ],
    links: [{ href: app.href, title: getTranslation(language, 'openName').replace('{name}', app.title) }, ...source],
    task: app.task,
  }
}

export const entriesIn = (items, toEntry, language) => items.map((item) => toEntry(item, language))

/** `{ id, title, items }` per group, for a list whose items name their group. */
export function inGroups(groups, items, toEntry, language) {
  return groups.map((group) => ({
    ...group,
    items: entriesIn(
      items.filter((item) => item.group === group.id),
      toEntry,
      language,
    ),
  }))
}
