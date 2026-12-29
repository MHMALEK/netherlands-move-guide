/** Tasks someone adds themselves. They stay in this browser: not in the account, not in analytics. */
const OWN_TASKS_KEY = 'hometo.mytasks.v1'
const MAX_LENGTH = 200

function isTask(item) {
  return typeof item?.id === 'string' && typeof item.text === 'string' && typeof item.done === 'boolean'
}

export function readOwnTasks() {
  try {
    const stored = JSON.parse(localStorage.getItem(OWN_TASKS_KEY))
    return Array.isArray(stored) ? stored.filter(isTask) : []
  } catch {
    return []
  }
}

export function writeOwnTasks(tasks) {
  try {
    localStorage.setItem(OWN_TASKS_KEY, JSON.stringify(tasks))
  } catch {
    /* quota / private mode */
  }
}

export function addOwnTask(tasks, text, id) {
  const clean = text.trim().slice(0, MAX_LENGTH)
  return clean ? [...tasks, { id, text: clean, done: false }] : tasks
}

export function toggleOwnTask(tasks, id) {
  return tasks.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
}

export function removeOwnTask(tasks, id) {
  return tasks.filter((task) => task.id !== id)
}
