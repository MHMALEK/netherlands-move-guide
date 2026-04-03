import {createClient} from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'

// apicdn.sanity.io can lag behind Studio edits (often ~1 min). Dev uses the API directly so phase emoji/title updates show up immediately.
// For production builds that must bypass CDN (e.g. preview deploys), set VITE_SANITY_USE_CDN=false.
const useCdn =
  import.meta.env.PROD && String(import.meta.env.VITE_SANITY_USE_CDN || '').toLowerCase() !== 'false'

export const sanityClient = createClient({
  projectId: 'wdnm68zw',
  dataset: 'production',
  useCdn,
  apiVersion: '2024-01-01', // use current date (YYYY-MM-DD) to target the latest API version
})

const builder = imageUrlBuilder(sanityClient)

export function urlFor(source) {
  return builder.image(source)
}

