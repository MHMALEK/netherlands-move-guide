import { createClerkClient, verifyToken } from '@clerk/backend'
import { isChange, MAX_CHANGES } from '../content/accountData.js'
import { AccountFull, database, deleteAccountData, readAccount, saveChanges } from './accountStore.js'

async function clerkUserId(token) {
  try {
    const { sub } = await verifyToken(token, { secretKey: process.env.CLERK_SECRET_KEY })
    return typeof sub === 'string' ? sub : null
  } catch {
    return null
  }
}

const deleteClerkUser = (userId) => createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY }).users.deleteUser(userId)

/**
 * GET reads what the account has, PUT saves `{ changes }` and answers with what it has then, DELETE removes the
 * account and everything in it. The user is always the one the token belongs to, never one named in the request.
 */
export async function handleAccount(
  { method, authorization, body },
  { db = database(), userIdOf = clerkUserId, deleteUser = deleteClerkUser } = {},
) {
  if (!db || (userIdOf === clerkUserId && !process.env.CLERK_SECRET_KEY)) return { status: 503, body: { error: 'closed' } }
  const token = /^Bearer\s+(\S+)$/i.exec(authorization || '')?.[1]
  const userId = token ? await userIdOf(token) : null
  if (!userId) return { status: 401, body: { error: 'sign-in' } }

  try {
    if (method === 'GET') return { status: 200, body: { data: await readAccount(db, userId), now: Date.now() } }
    if (method === 'PUT') {
      const changes = body?.changes
      if (!Array.isArray(changes) || changes.length > MAX_CHANGES) return { status: 400, body: { error: 'changes' } }
      const good = changes.filter(isChange)
      // The browser checks with the same rules, so this is an old version of the site, or not the site at all.
      if (good.length < changes.length) console.warn(`Account: left out ${changes.length - good.length} changes that are not valid`)
      return { status: 200, body: { data: await saveChanges(db, userId, good), now: Date.now() } }
    }
    if (method === 'DELETE') {
      // The data first: if Clerk fails after that, the person can still sign in and try again.
      await deleteAccountData(db, userId)
      await deleteUser(userId)
      return { status: 200, body: { deleted: true } }
    }
  } catch (error) {
    if (error instanceof AccountFull) return { status: 413, body: { error: 'full' } }
    console.error(`Account: ${method} failed:`, error.message)
    return { status: 500, body: { error: 'failed' } }
  }
  return { status: 405, body: { error: 'method' } }
}
