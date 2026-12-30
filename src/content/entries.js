/** Turns the stored texts into what `Entry` shows, and into what the searches look through. */
const searchText = (item) =>
  [item.also, item.more, item.needs, item.todo, item.meaning, item.stored, ...(item.tips ?? []), ...(item.signs ?? [])]
    .filter(Boolean)
    .join(' ')

const official = (item) => ({ href: item.officialLink.url, title: item.officialLink.title })

export function wordEntry(item) {
  return {
    id: item.id,
    title: item.term,
    text: item.meaning,
    also: searchText(item),
    say: item.say,
    more: item.more,
    parts: [{ label: 'What to do', body: item.todo, strong: true }],
    links: [official(item)],
    task: item.task,
  }
}

export function tipEntry(item) {
  return {
    id: item.id,
    title: item.term,
    text: item.meaning,
    also: searchText(item),
    more: item.more,
    links: [official(item)],
    see: item.see,
    task: item.task,
  }
}

export function scamEntry(item) {
  return {
    id: item.id,
    title: item.term,
    text: item.meaning,
    also: searchText(item),
    more: item.more,
    parts: [
      { label: 'How you notice', body: item.signs },
      { label: 'What to do', body: item.todo, strong: true },
    ],
    links: [official(item)],
    task: item.task,
  }
}

export function appEntry(app) {
  const source = app.source && app.source.url !== app.href ? [{ href: app.source.url, title: app.source.title }] : []
  return {
    id: app.id,
    title: app.title,
    text: app.text,
    also: searchText(app),
    more: app.more,
    parts: [
      { label: 'What you need first', body: app.needs, strong: true },
      { label: 'Good to know', body: app.tips },
    ],
    links: [{ href: app.href, title: `Open ${app.title}` }, ...source],
    task: app.task,
  }
}

/** `{ id, title, items }` per group, for a list whose items name their group. */
export function inGroups(groups, items, toEntry) {
  return groups.map((group) => ({ ...group, items: items.filter((item) => item.group === group.id).map(toEntry) }))
}
