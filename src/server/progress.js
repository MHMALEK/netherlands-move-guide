import { createClerkClient, verifyToken } from '@clerk/backend'
import { nextTickMap, readTickMap, TICKS_FIELD } from '../content/progressSync.js'

function client() {
  return createClerkClient({ secretKey: process.env.CLERK_SECRET_KEY })
}

async function userIdFromAuthorization(authorization) {
  if (!process.env.CLERK_SECRET_KEY) return null
  const match = /^Bearer\s+(\S+)$/i.exec(authorization || '')
  if (!match) return null
  try {
    const payload = await verifyToken(match[1], {
      secretKey: process.env.CLERK_SECRET_KEY,
    })
    return typeof payload?.sub === 'string' ? payload.sub : null
  } catch {
    return null
  }
}

export async function handleProgress({ method, authorization, body }) {
  const userId = await userIdFromAuthorization(authorization)
  if (!userId) return { status: 401, body: { error: 'Sign in required' } }

  const clerk = client()
  const user = await clerk.users.getUser(userId)
  if (method === 'GET') {
    return { status: 200, body: { ticks: readTickMap(user.privateMetadata) } }
  }
  if (method === 'PUT') {
    const ticks = nextTickMap(user.privateMetadata, body?.storageKey, body?.ids)
    if (!ticks) return { status: 400, body: { error: 'Bad progress' } }
    await clerk.users.updateUser(userId, {
      privateMetadata: {
        ...user.privateMetadata,
        [TICKS_FIELD]: ticks,
      },
    })
    return { status: 200, body: { ticks } }
  }
  return { status: 405, body: { error: 'Method not allowed' } }
}
