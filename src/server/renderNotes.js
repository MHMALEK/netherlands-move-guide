/** While the build renders a page, the page leaves here what must also go around it. The browser never uses this. */
let notes = { head: null, stored: new Set() }

export function startNotes() {
  notes = { head: null, stored: new Set() }
  return notes
}

export const noteHead = (head) => {
  notes.head = head
}
export const noteStored = (key) => notes.stored.add(key)
