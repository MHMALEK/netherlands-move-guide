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

// Fetch guide categories
export const fetchGuideCategories = async (language = 'fa') => {
  try {
    const query = `*[_type == "guideCategory" && (language == $language || language == $languageUpper)] | order(title asc) {
      _id,
      title,
      slug,
      description
    }`
    
    const languageUpper = language.toUpperCase()
    let categories = await sanityClient.fetch(query, { language, languageUpper })
    
    // If no results, try without language filter
    if (!categories || categories.length === 0) {
      const queryNoLang = `*[_type == "guideCategory"] | order(title asc) {
        _id,
        title,
        slug,
        description
      }`
      categories = await sanityClient.fetch(queryNoLang)
    }
    
    return categories || []
  } catch (error) {
    console.error('Error fetching guide categories:', error)
    return []
  }
}

// Fetch guides by category
export const fetchGuidesByCategory = async (categorySlug, language = 'fa') => {
  try {
    const query = `*[_type == "guide" && category->slug.current == $categorySlug && (language == $language || language == $languageUpper)] | order(publishedAt desc) {
      _id,
      title,
      slug,
      description,
      "category": category->title,
      "categorySlug": category->slug.current,
      "countries": countries[]->name,
      "posts": posts[] | order(order asc) {
        order,
        note,
        "post": post-> {
          _id,
          title,
          slug,
          mainImage,
          content,
          body,
          sources,
          "countries": countries[]->name
        }
      }
    }`
    
    const languageUpper = language.toUpperCase()
    let guides = await sanityClient.fetch(query, { categorySlug, language, languageUpper })
    
    // If no results, try without language filter
    if (!guides || guides.length === 0) {
      const queryNoLang = `*[_type == "guide" && category->slug.current == $categorySlug] | order(publishedAt desc) {
        _id,
        title,
        slug,
        description,
        "category": category->title,
        "categorySlug": category->slug.current,
        "countries": countries[]->name,
        "posts": posts[] | order(order asc) {
          order,
          note,
          "post": post-> {
            _id,
            title,
            slug,
            mainImage,
            content,
            body,
            sources,
            "countries": countries[]->name
          }
        }
      }`
      guides = await sanityClient.fetch(queryNoLang, { categorySlug })
    }
    
    return guides || []
  } catch (error) {
    console.error('Error fetching guides:', error)
    return []
  }
}

// Fetch all guides (for category selection)
export const fetchAllGuides = async (language = 'fa') => {
  try {
    const query = `*[_type == "guide" && (language == $language || language == $languageUpper)] | order(publishedAt desc) {
      _id,
      title,
      slug,
      description,
      "category": category->title,
      "categorySlug": category->slug.current,
      language
    }`
    
    const languageUpper = language.toUpperCase()
    let guides = await sanityClient.fetch(query, { language, languageUpper })
    
    if (!guides || guides.length === 0) {
      const queryNoLang = `*[_type == "guide"] | order(publishedAt desc) {
        _id,
        title,
        slug,
        description,
        "category": category->title,
        "categorySlug": category->slug.current,
        language
      }`
      guides = await sanityClient.fetch(queryNoLang)
    }
    
    return guides || []
  } catch (error) {
    console.error('Error fetching guides:', error)
    return []
  }
}

// Fetch all checklist items grouped by phase
export const fetchChecklistItems = async (language = 'fa') => {
  try {
    const query = `*[_type == "checklistItem" && (language == $language || language == $languageUpper)] | order(phase asc, order asc) {
      _id,
      title,
      mainImage,
      color,
      summary,
      phase,
      order,
      deadline,
      warning,
      tip,
      description,
      content,
      moreInfoLink,
      sources,
      "countries": countries[]->name
    }`
    
    const languageUpper = language.toUpperCase()
    let items = await sanityClient.fetch(query, { language, languageUpper })
    
    // If no results, try without language filter
    if (!items || items.length === 0) {
      const queryNoLang = `*[_type == "checklistItem"] | order(phase asc, order asc) {
        _id,
        title,
        mainImage,
        color,
        summary,
        phase,
        order,
        deadline,
        warning,
        tip,
        description,
        content,
        moreInfoLink,
        sources,
        "countries": countries[]->name
      }`
      items = await sanityClient.fetch(queryNoLang)
    }
    
    // Group by phase
    const groupedByPhase = {}
    items.forEach(item => {
      if (!groupedByPhase[item.phase]) {
        groupedByPhase[item.phase] = []
      }
      groupedByPhase[item.phase].push(item)
    })
    
    return groupedByPhase
  } catch (error) {
    console.error('Error fetching checklist items:', error)
    return {}
  }
}

// Fetch all phases
export const fetchPhases = async (language = 'fa') => {
  try {
    const query = `*[_type == "phase" && (language == $language || language == $languageUpper)] | order(order asc) {
      _id,
      id,
      title,
      mainText,
      mainImage,
      emoji,
      bgColor,
      borderColor,
      order,
      description,
      moreInfoLink
    }`
    
    const languageUpper = language.toUpperCase()
    let phases = await sanityClient.fetch(query, { language, languageUpper })
    
    // If no results, try without language filter
    if (!phases || phases.length === 0) {
      const queryNoLang = `*[_type == "phase"] | order(order asc) {
        _id,
        id,
        title,
        mainText,
        mainImage,
        emoji,
        bgColor,
        borderColor,
        order,
        description,
        moreInfoLink
      }`
      phases = await sanityClient.fetch(queryNoLang)
    }
    
    // Convert to object keyed by phase id for easy lookup
    const phasesMap = {}
    phases.forEach(phase => {
      phasesMap[phase.id] = {
        id: phase.id,
        title: phase.title,
        mainText: phase.mainText,
        mainImage: phase.mainImage,
        emoji: phase.emoji || '',
        bgColor: phase.bgColor,
        borderColor: phase.borderColor,
        order: phase.order,
        description: phase.description,
        moreInfoLink: phase.moreInfoLink,
      }
    })
    
    // Also return ordered array
    const phasesArray = phases.map(phase => phase.id)
    
    return {
      byId: phasesMap,
      order: phasesArray,
    }
  } catch (error) {
    console.error('Error fetching phases:', error)
    return { byId: {}, order: [] }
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

// Delete a document from Sanity
// Note: This requires a token with delete permissions
// You'll need to add a token to your Sanity client for this to work
export const deleteDocument = async (documentId) => {
  try {
    // This requires a write token - you'll need to configure it in sanity.js
    const result = await sanityClient.delete(documentId)
    return result
  } catch (error) {
    console.error('Error deleting document:', error)
    throw error
  }
}

