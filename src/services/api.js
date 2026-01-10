// API service for fetching data from Sanity
import {sanityClient, urlFor} from '../lib/sanity'

// Re-export urlFor for convenience
export {urlFor}

// Fetch all posts
export const fetchPosts = async (language = 'fa') => {
  try {
    // Try case-insensitive language match first, then without language filter
    let query = `*[_type == "post" && (language == $language || language == $languageUpper || language match $languageMatch)] | order(publishedAt desc) {
      _id,
      title,
      slug,
      excerpt,
      mainImage,
      publishedAt,
      language,
      "category": category->title,
      "categorySlug": category->slug.current,
      tags,
      "countries": countries[]->name,
      content,
      body
    }`
    
    const languageUpper = language.toUpperCase()
    const languageMatch = `${language}*`
    
    let posts = await sanityClient.fetch(query, { 
      language, 
      languageUpper, 
      languageMatch 
    })
    
    // If no posts found, try without language filter
    if (!posts || posts.length === 0) {
      console.log('No posts found with language filter, trying without language filter...')
      query = `*[_type == "post"] | order(publishedAt desc) {
        _id,
        title,
        slug,
        excerpt,
        mainImage,
        publishedAt,
        language,
        "category": category->title,
        "categorySlug": category->slug.current,
        tags,
        "countries": countries[]->name,
        content
      }`
      posts = await sanityClient.fetch(query)
    }
    
    console.log(`Fetched ${posts?.length || 0} posts`)
    if (posts && posts.length > 0) {
      console.log('Posts:', posts.map(p => ({ title: p.title, language: p.language, slug: p.slug })))
    }
    return posts || []
  } catch (error) {
    console.error('Error fetching posts:', error)
    // Return empty array instead of throwing to prevent app crash
    return []
  }
}

// Fetch a single post by slug
export const fetchPostBySlug = async (slug, language = 'fa') => {
  try {
    // Try with language filter first, then without
    let query = `*[_type == "post" && slug.current == $slug && (language == $language || language == $languageUpper)][0] {
      _id,
      title,
      slug,
      excerpt,
      mainImage,
      publishedAt,
      language,
      "category": category->title,
      "categorySlug": category->slug.current,
      tags,
      "countries": countries[]->name,
      content,
      body
    }`
    
    const languageUpper = language.toUpperCase()
    let post = await sanityClient.fetch(query, { slug, language, languageUpper })
    
    // If not found with language filter, try without
    if (!post) {
      query = `*[_type == "post" && slug.current == $slug][0] {
        _id,
        title,
        slug,
        excerpt,
        mainImage,
        publishedAt,
        language,
        "category": category->title,
        "categorySlug": category->slug.current,
        tags,
        "countries": countries[]->name,
        content
      }`
      post = await sanityClient.fetch(query, { slug })
    }
    
    return post
  } catch (error) {
    console.error('Error fetching post:', error)
    throw error
  }
}

// Fetch all categories
export const fetchCategories = async (language = 'fa') => {
  try {
    const query = `*[_type == "category" && language == $language] | order(title asc) {
      _id,
      title,
      slug,
      description
    }`
    
    const categories = await sanityClient.fetch(query, { language })
    return categories
  } catch (error) {
    console.error('Error fetching categories:', error)
    throw error
  }
}

// Legacy functions for steps (keeping for compatibility)
export const fetchSteps = async () => {
  try {
    // TODO: Replace with actual API endpoint
    const mockData = []
    return mockData
  } catch (error) {
    console.error('Error fetching steps:', error)
    throw error
  }
}

export const updateStepStatus = async (stepId, completed) => {
  try {
    // TODO: Implement when needed
    return { stepId, completed }
  } catch (error) {
    console.error('Error updating step status:', error)
    throw error
  }
}

