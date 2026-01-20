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
export const fetchPostBySlug = async (slug, language = 'fa', country = null) => {
  try {
    // Try with language filter first, then without
    let query = `*[_type == "post" && slug.current == $slug && (language == $language || language == $languageUpper)`
    const params = { slug, language, languageUpper: language.toUpperCase() }
    
    // Add country filter if provided
    if (country) {
      query += ` && $country in countries[]->code`
      params.country = country
    }
    
    query += `][0] {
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
      "countryCodes": countries[]->code,
      content,
      body
    }`
    
    let post = await sanityClient.fetch(query, params)
    
    // If not found with language filter, try without (but still with country if provided)
    if (!post) {
      let queryNoLang = `*[_type == "post" && slug.current == $slug`
      const paramsNoLang = { slug }
      
      if (country) {
        queryNoLang += ` && $country in countries[]->code`
        paramsNoLang.country = country
      }
      
      queryNoLang += `][0] {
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
        "countryCodes": countries[]->code,
        content
      }`
      post = await sanityClient.fetch(queryNoLang, paramsNoLang)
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
export const fetchChecklistItems = async (language = 'fa', country = null) => {
  try {
    // Build query with language and optional country filter
    // Country filter: include items with matching country OR items with no country (general content)
    let query = `*[_type == "checklistItem" && (language == $language || language == $languageUpper)`
    const params = { language, languageUpper: language.toUpperCase() }
    
    // Add country filter if provided
    // Include items that match the country OR items with no countries set (general content)
    if (country) {
      query += ` && (count(countries) == 0 || $country in countries[]->code)`
      params.country = country
    }
    
    query += `] | order(order asc) {
      _id,
      title,
      mainImage,
      color,
      summary,
      "phase": coalesce(phase->id, phase),
      "phaseRef": phase._ref,
      "isPhaseRef": defined(phase._ref),
      order,
      deadline,
      warning,
      tip,
      description,
      content,
      moreInfoLink,
      sources,
      "countries": countries[]->name,
      "countryCodes": countries[]->code
    }`
    
    let items = await sanityClient.fetch(query, params)
    
    // Group by phase
    const groupedByPhase = {}
    items.forEach(item => {
      if (!item.phase) {
        console.warn('Checklist item missing phase:', item._id, item.title)
        return
      }
      
      const phaseId = item.phase
      if (!groupedByPhase[phaseId]) {
        groupedByPhase[phaseId] = []
      }
      groupedByPhase[phaseId].push(item)
    })
    
    return groupedByPhase
  } catch (error) {
    console.error('Error fetching checklist items:', error)
    return {}
  }
}

// Fetch all phases
// eslint-disable-next-line no-unused-vars
export const fetchPhases = async (language = 'fa', country = null) => {
  try {
    // Build query with language filter (phases typically don't have country filter)
    // country parameter kept for API consistency but not used in query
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
    
    // Return ordered array of phase IDs
    const phasesArray = phases.map(phase => phase.id)
    // Remove duplicates and maintain order
    const uniquePhasesArray = [...new Set(phasesArray)]
    
    return {
      byId: phasesMap,
      order: uniquePhasesArray,
    }
  } catch (error) {
    console.error('Error fetching phases:', error)
    return { byId: {}, order: [] }
  }
}

// Fetch all useful apps grouped by category
export const fetchUsefulApps = async (language = 'fa', country = null) => {
  try {
    // Build query with language and optional country filter
    let query = `*[_type == "usefulApp" && (language == $language || language == $languageUpper)`
    const params = { language, languageUpper: language.toUpperCase() }
    
    // Add country filter if provided
    // Include apps that match the country OR apps with no countries set (general content)
    if (country) {
      query += ` && (count(countries) == 0 || $country in countries[]->code)`
      params.country = country
    }
    
    query += `] | order(order asc) {
      _id,
      title,
      description,
      icon,
      websiteLink,
      tags,
      order,
      "category": category-> {
        _id,
        title,
        slug,
        description,
        icon
      },
      "countries": countries[]->name,
      "countryCodes": countries[]->code
    }`
    
    let apps = await sanityClient.fetch(query, params)
    
    // If no results, try without language filter
    if (!apps || apps.length === 0) {
      let queryNoLang = `*[_type == "usefulApp"`
      const paramsNoLang = {}
      
      if (country) {
        queryNoLang += ` && (count(countries) == 0 || $country in countries[]->code)`
        paramsNoLang.country = country
      }
      
      queryNoLang += `] | order(order asc) {
        _id,
        title,
        description,
        icon,
        websiteLink,
        tags,
        order,
        "category": category-> {
          _id,
          title,
          slug,
          description,
          icon
        },
        "countries": countries[]->name,
        "countryCodes": countries[]->code
      }`
      
      apps = await sanityClient.fetch(queryNoLang, paramsNoLang)
    }
    
    // Group apps by category
    const groupedByCategory = {}
    apps.forEach(app => {
      if (!app.category) {
        console.warn('Useful app missing category:', app._id, app.title)
        return
      }
      
      const categoryId = app.category._id
      if (!groupedByCategory[categoryId]) {
        groupedByCategory[categoryId] = {
          category: app.category,
          apps: []
        }
      }
      groupedByCategory[categoryId].apps.push(app)
    })
    
    // Sort apps within each category by order
    Object.keys(groupedByCategory).forEach(categoryId => {
      groupedByCategory[categoryId].apps.sort((a, b) => (a.order || 0) - (b.order || 0))
    })
    
    return groupedByCategory
  } catch (error) {
    console.error('Error fetching useful apps:', error)
    return {}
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

// Fetch all article categories
export const fetchArticleCategories = async (language = 'fa') => {
  try {
    // Try with language filter first (including null language)
    const query = `*[_type == "articleCategory" && (language == $language || language == $languageUpper || !defined(language))] | order(title asc) {
      _id,
      title,
      slug,
      description,
      icon
    }`
    
    const languageUpper = language.toUpperCase()
    let categories = await sanityClient.fetch(query, { language, languageUpper })
    
    // If no results, try without language filter
    if (!categories || categories.length === 0) {
      const queryNoLang = `*[_type == "articleCategory"] | order(title asc) {
        _id,
        title,
        slug,
        description,
        icon
      }`
      categories = await sanityClient.fetch(queryNoLang)
    }
    
    return categories || []
  } catch (error) {
    console.error('Error fetching article categories:', error)
    return []
  }
}

// Fetch all articles
export const fetchArticles = async (language = 'fa', categorySlug = null) => {
  try {
    // Try with language filter first (including null language)
    let query = `*[_type == "article" && (language == $language || language == $languageUpper || !defined(language))`
    const params = { language, languageUpper: language.toUpperCase() }
    
    // Add category filter if provided
    if (categorySlug) {
      query += ` && $categorySlug in categories[]->slug.current`
      params.categorySlug = categorySlug
    }
    
    query += `] | order(publishedAt desc) {
      _id,
      title,
      slug,
      shortDesc,
      longDesc,
      mainImage,
      source,
      tags,
      publishedAt,
      language,
      "categories": categories[]-> {
        _id,
        title,
        slug,
        description,
        icon
      }
    }`
    
    let articles = await sanityClient.fetch(query, params)
    
    // If no results, try without language filter at all
    if (!articles || articles.length === 0) {
      let queryNoLang = `*[_type == "article"`
      const paramsNoLang = {}
      
      if (categorySlug) {
        queryNoLang += ` && $categorySlug in categories[]->slug.current`
        paramsNoLang.categorySlug = categorySlug
      }
      
      queryNoLang += `] | order(publishedAt desc) {
        _id,
        title,
        slug,
        shortDesc,
        longDesc,
        mainImage,
        source,
        tags,
        publishedAt,
        language,
        "categories": categories[]-> {
          _id,
          title,
          slug,
          description,
          icon
        }
      }`
      articles = await sanityClient.fetch(queryNoLang, paramsNoLang)
    }
    
    return articles || []
  } catch (error) {
    console.error('Error fetching articles:', error)
    return []
  }
}

// Fetch a single article by slug
export const fetchArticleBySlug = async (slug, language = 'fa') => {
  try {
    // Try with language filter first (including null language)
    let query = `*[_type == "article" && slug.current == $slug && (language == $language || language == $languageUpper || !defined(language))][0] {
      _id,
      title,
      slug,
      shortDesc,
      longDesc,
      mainImage,
      source,
      tags,
      publishedAt,
      language,
      "categories": categories[]-> {
        _id,
        title,
        slug,
        description,
        icon
      }
    }`
    
    const languageUpper = language.toUpperCase()
    let article = await sanityClient.fetch(query, { slug, language, languageUpper })
    
    // If not found with language filter, try without
    if (!article) {
      const queryNoLang = `*[_type == "article" && slug.current == $slug][0] {
        _id,
        title,
        slug,
        shortDesc,
        longDesc,
        mainImage,
        source,
        tags,
        publishedAt,
        language,
        "categories": categories[]-> {
          _id,
          title,
          slug,
          description,
          icon
        }
      }`
      article = await sanityClient.fetch(queryNoLang, { slug })
    }
    
    return article
  } catch (error) {
    console.error('Error fetching article:', error)
    throw error
  }
}

