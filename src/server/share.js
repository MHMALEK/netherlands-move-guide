import { createHash } from 'node:crypto'
import { createClient } from '@sanity/client'
import { checkShared } from '../content/sharing.js'

/** More than this waiting to be read is not a busy day but a robot. It also protects the Sanity plan. */
const MAX_WAITING = 200

function sanity() {
  if (!process.env.SANITY_WRITE_TOKEN) return null
  return createClient({
    projectId: 'wdnm68zw',
    dataset: 'production',
    apiVersion: '2024-01-01',
    useCdn: false,
    perspective: 'raw',
    token: process.env.SANITY_WRITE_TOKEN,
  })
}

/**
 * Keeps a text as a draft. The dataset is public, but Sanity shows drafts only to who is signed in, so nobody can
 * read a text before it is published in the Studio.
 */
export async function handleShare({ method, body, client = sanity() }) {
  if (method !== 'POST') return { status: 405, body: { error: 'method' } }
  if (!client) return { status: 503, body: { error: 'closed' } }
  // People do not see this field, robots fill it in.
  if (body?.leaveEmpty) return { status: 400, body: { error: 'failed' } }
  if (!/^[a-f0-9]{32}$/.test(body?.key ?? '')) return { status: 400, body: { error: 'failed' } }
  const { value, errors } = checkShared(body)
  if (errors) return { status: 400, body: { error: 'check', fields: errors } }

  // Sending the same form twice gives one draft. The id is public after publishing and the key is not, so nobody
  // can write a draft over a text that is on the site.
  const id = createHash('sha256').update(body.key).digest('hex').slice(0, 32)
  try {
    const waiting = await client.fetch('count(*[_type == "sharedPost" && _id in path("drafts.**")])')
    if (waiting >= MAX_WAITING) return { status: 429, body: { error: 'busy' } }
    await client.createIfNotExists({
      _id: `drafts.shared-${id}`,
      _type: 'sharedPost',
      ...value,
      sentAt: new Date().toISOString(),
    })
    return { status: 200, body: { ok: true } }
  } catch (error) {
    // Never the text itself: it can hold someone's phone number.
    console.error('A shared text was not saved:', error?.statusCode ?? '', error?.name ?? 'Error')
    return { status: 502, body: { error: 'failed' } }
  }
}
