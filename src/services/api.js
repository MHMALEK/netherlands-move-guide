import { correctApp } from '../content/appCorrections'
import { phaseTitle } from '../content/phaseTitles'
// API service for fetching data from Sanity
import {sanityClient, urlFor} from '../lib/sanity'

// Re-export urlFor for convenience
export {urlFor}

// Fetch all posts
export const fetchPosts = async (language = 'fa', guideCategoryId = null) => {
  try {
    // First try with selected language only
    let query = `*[_type == "post" && (language == $language || language == $languageUpper || language match $languageMatch)`
    const params = { 
      language, 
      languageUpper: language.toUpperCase(), 
      languageMatch: `${language}*`
    }
    
    // Add guideCategory filter if provided
    // If guideCategory is selected, ONLY show posts with that category (exclude general ones)
    if (guideCategoryId) {
      query += ` && guideCategory._ref == $guideCategoryId`
      params.guideCategoryId = guideCategoryId
    }
    
    query += `] | order(publishedAt desc) {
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
    
    let posts = await sanityClient.fetch(query, params)
    
    // If no results found and guideCategory is selected, try again with English as fallback
    if ((!posts || posts.length === 0) && guideCategoryId) {
      let fallbackQuery = `*[_type == "post" && (language == "en" || language == "EN" || !defined(language))`
      const fallbackParams = {}
      
      // Apply guideCategory filter
      fallbackQuery += ` && guideCategory._ref == $guideCategoryId`
      fallbackParams.guideCategoryId = guideCategoryId
      
      fallbackQuery += `] | order(publishedAt desc) {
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
      
      posts = await sanityClient.fetch(fallbackQuery, fallbackParams)
    }
    
    // If still no posts found (and no guideCategory), try without language filter (legacy fallback)
    if ((!posts || posts.length === 0) && !guideCategoryId) {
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

// Fetch all guides (for category selection)
export const fetchAllGuides = async (language = 'fa', country = null) => {
  try {
    let query = `*[_type == "guide" && (language == $language || language == $languageUpper)`
    const params = { language, languageUpper: language.toUpperCase() }
    
    // Add country filter if provided
    if (country) {
      query += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
      params.country = country
    }
    
    query += `] | order(publishedAt desc) {
      _id,
      title,
      slug,
      description,
      featuredImage,
      "category": category-> {
        _id,
        title,
        slug
      },
      "phaseIds": phases[]->_id,
      "countries": countries[]->name,
      "countryCodes": countries[]->code,
      language
    }`
    
    let guides = await sanityClient.fetch(query, params)
    
    if (!guides || guides.length === 0) {
      const queryNoLang = `*[_type == "guide"] | order(publishedAt desc) {
        _id,
        title,
        slug,
        description,
        featuredImage,
        "category": category-> {
          _id,
          title,
          slug
        },
        "phaseIds": phases[]->_id,
        "countries": countries[]->name,
        "countryCodes": countries[]->code,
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

// Fetch guide categories
// eslint-disable-next-line no-unused-vars
export const fetchGuideCategories = async (language = 'fa', country = null) => {
  try {
    // Fetch all guide categories (including drafts) without strict language filtering
    // This allows categories to show regardless of language setting
    const query = `*[_type == "guideCategory"] | order(title asc) {
      _id,
      title,
      slug,
      description,
      icon
    }`
    
    // Use raw perspective to include drafts, and disable CDN to avoid caching issues
    // Create a client instance with raw perspective
    const clientWithRaw = sanityClient.withConfig({ 
      useCdn: false,
      perspective: 'raw' 
    })
    let categories = await clientWithRaw.fetch(query)
    
    return categories || []
  } catch (error) {
    console.error('Error fetching guide categories:', error)
    return []
  }
}

// Fetch guides by category
export const fetchGuidesByCategory = async (categorySlug, language = 'fa', country = null) => {
  try {
    let query = `*[_type == "guide" && category->slug.current == $categorySlug && (language == $language || language == $languageUpper)`
    const params = { categorySlug, language, languageUpper: language.toUpperCase() }
    
    // Add country filter if provided
    if (country) {
      query += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
      params.country = country
    }
    
    query += `] | order(publishedAt desc) {
      _id,
      title,
      slug,
      description,
      featuredImage,
      "category": category-> {
        _id,
        title,
        slug
      },
      "phaseIds": phases[]->_id,
      "posts": posts[]-> {
        _id,
        title,
        slug,
        mainImage,
        excerpt,
        publishedAt
      },
      "articles": articles[]-> {
        _id,
        title,
        slug,
        mainImage,
        shortDesc,
        publishedAt
      },
      "countries": countries[]->name,
      "countryCodes": countries[]->code
    }`
    
    let guides = await sanityClient.fetch(query, params)
    
    // If no results, try without language filter
    if (!guides || guides.length === 0) {
      let queryNoLang = `*[_type == "guide" && category->slug.current == $categorySlug`
      const paramsNoLang = { categorySlug }
      
      if (country) {
        queryNoLang += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
        paramsNoLang.country = country
      }
      
      queryNoLang += `] | order(publishedAt desc) {
        _id,
        title,
        slug,
        description,
        featuredImage,
        "category": category-> {
          _id,
          title,
          slug
        },
        "phaseIds": phases[]->_id,
        "posts": posts[]-> {
          _id,
          title,
          slug,
          mainImage,
          excerpt,
          publishedAt
        },
        "articles": articles[]-> {
          _id,
          title,
          slug,
          mainImage,
          shortDesc,
          publishedAt
        },
        "countries": countries[]->name,
        "countryCodes": countries[]->code
      }`
      guides = await sanityClient.fetch(queryNoLang, paramsNoLang)
    }
    
    return guides || []
  } catch (error) {
    console.error('Error fetching guides by category:', error)
    return []
  }
}

// Fetch guide items grouped by phase
export const fetchGuideItems = async (guideId, language = 'fa', country = null) => {
  try {
    let query = `*[_type == "guideItem" && guide._ref == $guideId && (language == $language || language == $languageUpper)`
    const params = { guideId, language, languageUpper: language.toUpperCase() }
    
    // Add country filter if provided
    if (country) {
      query += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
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
      order,
      deadline,
      warning,
      warningTitle,
      tip,
      description,
      moreInfoLink,
      whatToBring,
      "countries": countries[]->name,
      "countryCodes": countries[]->code
    }`
    
    let items = await sanityClient.fetch(query, params)
    
    // Group by phase
    const groupedByPhase = {}
    items.forEach(item => {
      if (!item.phase) {
        console.warn('Guide item missing phase:', item._id, item.title)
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
    console.error('Error fetching guide items:', error)
    return {}
  }
}

// Fetch a single guide by slug with full details
export const fetchGuideBySlug = async (slug, language = 'fa', country = null) => {
  try {
    let query = `*[_type == "guide" && slug.current == $slug && (language == $language || language == $languageUpper)`
    const params = { slug, language, languageUpper: language.toUpperCase() }
    
    // Add country filter if provided
    if (country) {
      query += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
      params.country = country
    }
    
    query += `][0] {
      _id,
      title,
      slug,
      description,
      featuredImage,
      "category": category-> {
        _id,
        title,
        slug,
        icon
      },
      "phaseIds": phases[]->_id,
      "posts": posts[]-> {
        _id,
        title,
        slug,
        mainImage,
        excerpt,
        publishedAt,
        "category": category->title
      },
      "articles": articles[]-> {
        _id,
        title,
        slug,
        mainImage,
        shortDesc,
        publishedAt,
        "category": category->title
      },
      "countries": countries[]->name,
      "countryCodes": countries[]->code,
      publishedAt
    }`
    
    const guide = await sanityClient.fetch(query, params)
    
    if (!guide) {
      // Try without language filter
      let queryNoLang = `*[_type == "guide" && slug.current == $slug`
      const paramsNoLang = { slug }
      
      if (country) {
        queryNoLang += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
        paramsNoLang.country = country
      }
      
      queryNoLang += `][0] {
        _id,
        title,
        slug,
        description,
        featuredImage,
        "category": category-> {
          _id,
          title,
          slug,
          icon
        },
        "phaseIds": phases[]->_id,
        "posts": posts[]-> {
          _id,
          title,
          slug,
          mainImage,
          excerpt,
          publishedAt,
          "category": category->title
        },
        "articles": articles[]-> {
          _id,
          title,
          slug,
          mainImage,
          shortDesc,
          publishedAt,
          "category": category->title
        },
        "countries": countries[]->name,
        "countryCodes": countries[]->code,
        publishedAt
      }`
      return await sanityClient.fetch(queryNoLang, paramsNoLang)
    }
    
    return guide
  } catch (error) {
    console.error('Error fetching guide by slug:', error)
    return null
  }
}

// Fetch full guide timeline (guide + phases + items + posts + articles)
export const fetchGuideTimeline = async (guideId, language = 'fa', country = null) => {
  try {
    // Fetch guide details
    const guide = await sanityClient.fetch(
      `*[_type == "guide" && _id == $guideId][0] {
        _id,
        title,
        slug,
        description,
        featuredImage,
        "category": category-> {
          _id,
          title,
          slug,
          icon
        },
        "phaseIds": phases[]->_id,
        "posts": posts[]-> {
          _id,
          title,
          slug,
          mainImage,
          excerpt,
          publishedAt,
          "category": category->title
        },
        "articles": articles[]-> {
          _id,
          title,
          slug,
          mainImage,
          shortDesc,
          publishedAt,
          "category": category->title
        },
        "countries": countries[]->name,
        "countryCodes": countries[]->code,
        publishedAt
      }`,
      { guideId }
    )
    
    if (!guide) {
      return null
    }
    
    // Fetch phases and guide items for this guide
    const [phases, items] = await Promise.all([
      fetchPhases(language, country, guideId),
      fetchGuideItems(guideId, language, country)
    ])
    
    return {
      guide,
      phases,
      items,
      posts: guide.posts || [],
      articles: guide.articles || []
    }
  } catch (error) {
    console.error('Error fetching guide timeline:', error)
    return null
  }
}

/**
 * When the same title exists twice in one phase (e.g. one doc with language "en" and one with
 * no language), both match `!defined(language) || language == $lang` and the UI shows duplicates.
 * Keep the document whose language matches the request; otherwise keep the language-agnostic one.
 */
function dedupeChecklistItemsByPhaseAndTitle(items, preferredLanguage) {
  if (!items?.length) return items
  const lang = preferredLanguage || 'en'
  const upper = lang.toUpperCase()
  const rank = (l) => {
    if (l === lang || l === upper) return 2
    if (l == null || l === '') return 1
    return 0
  }

  const byKey = new Map()
  for (const item of items) {
    const titleNorm = (item.title || '').trim().toLowerCase()
    const key = item.phase ? `${item.phase}::${titleNorm}` : `__nophase__::${item._id}`
    const cur = byKey.get(key)
    if (!cur) {
      byKey.set(key, item)
      continue
    }
    if (rank(item.language) > rank(cur.language)) {
      byKey.set(key, item)
    } else if (rank(item.language) === rank(cur.language) && item._id.localeCompare(cur._id) < 0) {
      byKey.set(key, item)
    }
  }

  const seen = new Set()
  const out = []
  for (const item of items) {
    const titleNorm = (item.title || '').trim().toLowerCase()
    const key = item.phase ? `${item.phase}::${titleNorm}` : `__nophase__::${item._id}`
    const winner = byKey.get(key)
    if (winner._id !== item._id) continue
    if (seen.has(item._id)) continue
    seen.add(item._id)
    out.push(item)
  }
  return out
}

/** Some documents have no language. On their own they are a fragment of the guide, not a translation. */
function hasLanguage(documents, language) {
  return (documents ?? []).some((document) => document.language?.toLowerCase() === language)
}

// Fetch all checklist items grouped by phase
export const fetchChecklistItems = async (language = 'fa', country = null, requirementId = null, guideCategoryId = null) => {
  try {
    // Build query with language and optional country filter
    // First try with selected language only, then fall back to English if no results
    // Items with no language are treated as global (same as en-only fallbacks elsewhere)
    let query = `*[_type == "checklistItem" && (language == $language || language == $languageUpper || !defined(language))`
    const params = { language, languageUpper: language.toUpperCase() }
    
    // Add country filter if provided
    // Include items that match the country OR items with no countries set (general content)
    if (country) {
      query += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
      params.country = country
    }
    
    // Add requirement filter if provided
    // Include items that match the requirement OR items with no requirement (general items)
    if (requirementId) {
      query += ` && (!defined(requirement) || requirement._ref == $requirementId)`
      params.requirementId = requirementId
    }
    
    // Add guideCategory filter if provided
    // If guideCategory is selected, show items that have this category directly OR through their phase
    if (guideCategoryId) {
      query += ` && (guideCategory._ref == $guideCategoryId || phase->guideCategory._ref == $guideCategoryId)`
      params.guideCategoryId = guideCategoryId
    }
    
    query += `] | order(order asc) {
      _id,
      title,
      language,
      important,
      importanceRank,
      mainImage,
      color,
      summary,
      "phase": coalesce(phase->id, phase),
      "phaseRef": phase._ref,
      "isPhaseRef": defined(phase._ref),
      "requirement": requirement-> {
        _id,
        title,
        slug
      },
      order,
      deadline,
      warning,
      tip,
      description,
      content,
      moreInfoLink,
      whatToBring,
      sources,
      "countries": countries[]->name,
      "countryCodes": countries[]->code
    }`
    
    let items = await sanityClient.fetch(query, params)
    if (language !== 'en' && !hasLanguage(items, language)) {
      return fetchChecklistItems('en', country, requirementId, guideCategoryId)
    }
    items = dedupeChecklistItemsByPhaseAndTitle(items, language)
    
    // If no results found and guideCategory is selected, try again with English as fallback
    if ((!items || items.length === 0) && guideCategoryId) {
      let fallbackQuery = `*[_type == "checklistItem" && (language == "en" || language == "EN" || !defined(language))`
      const fallbackParams = {}
      
      // Apply same country filter
      if (country) {
        fallbackQuery += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
        fallbackParams.country = country
      }
      
      // Apply same requirement filter
      if (requirementId) {
        fallbackQuery += ` && (!defined(requirement) || requirement._ref == $requirementId)`
        fallbackParams.requirementId = requirementId
      }
      
      // Apply guideCategory filter (check both item's category and phase's category)
      fallbackQuery += ` && (guideCategory._ref == $guideCategoryId || phase->guideCategory._ref == $guideCategoryId)`
      fallbackParams.guideCategoryId = guideCategoryId
      
      fallbackQuery += `] | order(order asc) {
        _id,
        title,
        language,
        important,
        importanceRank,
        mainImage,
        color,
        summary,
        "phase": coalesce(phase->id, phase),
        "phaseRef": phase._ref,
        "isPhaseRef": defined(phase._ref),
        "requirement": requirement-> {
          _id,
          title,
          slug
        },
        order,
        deadline,
        warning,
        tip,
        description,
        content,
        moreInfoLink,
        whatToBring,
        sources,
        "countries": countries[]->name,
        "countryCodes": countries[]->code
      }`
      
      items = await sanityClient.fetch(fallbackQuery, fallbackParams)
      items = dedupeChecklistItemsByPhaseAndTitle(items, 'en')
    }
    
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
export const fetchPhases = async (language = 'fa', country = null, requirementOrGuideId = null, guideCategoryId = null) => {
  try {
    // If requirementOrGuideId is provided, fetch phases from that requirement or guide
    // Otherwise, fetch all phases
    let query
    const params = { language, languageUpper: language.toUpperCase() }
    let phaseIds = null // Store phaseIds for fallback query
    
    if (requirementOrGuideId) {
      // Check if it's a requirement or guide
      const requirementQuery = `*[_type == "requirement" && _id == $id][0] {
        "phaseIds": phases[]->_id,
        _type
      }`
      const guideQuery = `*[_type == "guide" && _id == $id][0] {
        "phaseIds": phases[]->_id,
        _type
      }`
      
      const [requirement, guide] = await Promise.all([
        sanityClient.fetch(requirementQuery, { id: requirementOrGuideId }),
        sanityClient.fetch(guideQuery, { id: requirementOrGuideId })
      ])
      
      const entity = requirement || guide
      phaseIds = entity?.phaseIds
      
      if (phaseIds && phaseIds.length > 0) {
        // Entity has specific phases, fetch only those (optionally filtered by guideCategory and country)
        query = `*[_type == "phase" && (language == $language || language == $languageUpper || !defined(language)) && _id in $phaseIds`
        params.phaseIds = phaseIds
        
        // Add country filter if provided
        if (country) {
          query += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
          params.country = country
        }
        
        // Add guideCategory filter if provided
        if (guideCategoryId) {
          query += ` && guideCategory._ref == $guideCategoryId`
          params.guideCategoryId = guideCategoryId
        }
        
        query += `] | order(order asc) {
          _id,
          id,
          language,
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
      } else {
        // Entity doesn't specify phases, fetch all phases (optionally filtered by guideCategory and country)
        query = `*[_type == "phase" && (language == $language || language == $languageUpper || !defined(language))`
        
        // Add country filter if provided
        if (country) {
          query += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
          params.country = country
        }
        
        // Add guideCategory filter if provided
        if (guideCategoryId) {
          query += ` && guideCategory._ref == $guideCategoryId`
          params.guideCategoryId = guideCategoryId
        }
        
        query += `] | order(order asc) {
          _id,
          id,
          language,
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
      }
    } else {
      // No requirement/guide specified, fetch all phases (optionally filtered by guideCategory and country)
      query = `*[_type == "phase" && (language == $language || language == $languageUpper || !defined(language))`
      
      // Add country filter if provided
      if (country) {
        query += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
        params.country = country
      }
      
      // Add guideCategory filter if provided
      // If guideCategory is selected, ONLY show phases with that category (exclude general ones)
      if (guideCategoryId) {
        query += ` && guideCategory._ref == $guideCategoryId`
        params.guideCategoryId = guideCategoryId
      }
      
      query += `] | order(order asc) {
        _id,
        id,
        language,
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
    }
    
    let phases = await sanityClient.fetch(query, params)
    if (language !== 'en' && !hasLanguage(phases, language)) {
      return fetchPhases('en', country, requirementOrGuideId, guideCategoryId)
    }
    
    // If no results found and guideCategory is selected, try again with English as fallback
    if ((!phases || phases.length === 0) && guideCategoryId) {
      let fallbackQuery
      const fallbackParams = {}
      
      if (requirementOrGuideId && phaseIds && phaseIds.length > 0) {
        fallbackQuery = `*[_type == "phase" && (language == "en" || language == "EN" || !defined(language)) && _id in $phaseIds`
        fallbackParams.phaseIds = phaseIds
      } else {
        fallbackQuery = `*[_type == "phase" && (language == "en" || language == "EN" || !defined(language))`
      }
      
      // Apply country filter
      if (country) {
        fallbackQuery += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
        fallbackParams.country = country
      }
      
      // Apply guideCategory filter
      fallbackQuery += ` && guideCategory._ref == $guideCategoryId`
      fallbackParams.guideCategoryId = guideCategoryId
      
      fallbackQuery += `] | order(order asc) {
        _id,
        id,
        language,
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
      
      phases = await sanityClient.fetch(fallbackQuery, fallbackParams)
    }
    
    // Convert to object keyed by phase id for easy lookup
    const phasesMap = {}
    phases.forEach(phase => {
      phasesMap[phase.id] = {
        id: phase.id,
        title: phaseTitle(phase.title),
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

// Fetch all requirements
export const fetchRequirements = async (language = 'fa', country = null) => {
  try {
    let query = `*[_type == "requirement" && (language == $language || language == $languageUpper)`
    const params = { language, languageUpper: language.toUpperCase() }
    
    // Add country filter if provided
    if (country) {
      query += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
      params.country = country
    }
    
    query += `] | order(order asc, title asc) {
      _id,
      title,
      slug,
      description,
      icon,
      featuredImage,
      "category": category-> {
        _id,
        title,
        slug
      },
      tags,
      "phaseIds": phases[]->_id,
      "countries": countries[]->name,
      "countryCodes": countries[]->code,
      isDefault,
      order
    }`
    
    const requirements = await sanityClient.fetch(query, params)
    return requirements || []
  } catch (error) {
    console.error('Error fetching requirements:', error)
    return []
  }
}

// Fetch a single requirement by slug
export const fetchRequirementBySlug = async (slug, language = 'fa', country = null) => {
  try {
    let query = `*[_type == "requirement" && slug.current == $slug && (language == $language || language == $languageUpper)`
    const params = { slug, language, languageUpper: language.toUpperCase() }
    
    // Add country filter if provided
    if (country) {
      query += ` && (!defined(countries) || count(countries) == 0 || $country in countries[]->code)`
      params.country = country
    }
    
    query += `][0] {
      _id,
      title,
      slug,
      description,
      icon,
      featuredImage,
      "category": category-> {
        _id,
        title,
        slug
      },
      tags,
      "phaseIds": phases[]->_id,
      "countries": countries[]->name,
      "countryCodes": countries[]->code,
      isDefault,
      order
    }`
    
    const requirement = await sanityClient.fetch(query, params)
    return requirement || null
  } catch (error) {
    console.error('Error fetching requirement by slug:', error)
    return null
  }
}

// Fetch timeline for a specific requirement (phases + checklist items)
export const fetchRequirementTimeline = async (requirementId, language = 'fa', country = null) => {
  try {
    // Fetch requirement details
    const requirement = await sanityClient.fetch(
      `*[_type == "requirement" && _id == $requirementId][0] {
        _id,
        title,
        slug,
        description,
        icon,
        featuredImage,
        "category": category-> {
          _id,
          title,
          slug
        },
        tags,
        "phaseIds": phases[]->_id,
        "countries": countries[]->name,
        "countryCodes": countries[]->code,
        isDefault,
        order
      }`,
      { requirementId }
    )
    
    if (!requirement) {
      return null
    }
    
    // Fetch phases and checklist items for this requirement
    const [phases, items] = await Promise.all([
      fetchPhases(language, country, requirementId),
      fetchChecklistItems(language, country, requirementId)
    ])
    
    return {
      requirement,
      phases,
      items
    }
  } catch (error) {
    console.error('Error fetching requirement timeline:', error)
    return null
  }
}

// Fetch all useful apps grouped by category
// Apps are static and shown to everyone regardless of country/user type
// eslint-disable-next-line no-unused-vars
export const fetchUsefulApps = async (language = 'fa', country = null) => {
  try {
    // Build query with language filter only (no country filter - apps are static)
    let query = `*[_type == "usefulApp" && (language == $language || language == $languageUpper || !defined(language))`
    const params = { language, languageUpper: language.toUpperCase() }
    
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
    
    // If no results, try without language filter (show all apps)
    if (!apps || apps.length === 0) {
      query = `*[_type == "usefulApp"] | order(order asc) {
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
      
      apps = await sanityClient.fetch(query)
    }
    
    apps = apps.map(correctApp)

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

// Fetch all countries
export const fetchCountries = async () => {
  try {
    const query = `*[_type == "country"] | order(name asc) {
      _id,
      name,
      code,
      flag,
      description
    }`
    
    const countries = await sanityClient.fetch(query)
    
    // Deduplicate by country code (keep first occurrence)
    if (countries && countries.length > 0) {
      const seen = new Set()
      const unique = []
      for (const country of countries) {
        const key = country.code?.toUpperCase() || country.name
        if (!seen.has(key)) {
          seen.add(key)
          unique.push(country)
        }
      }
      return unique
    }
    
    return countries || []
  } catch (error) {
    console.error('Error fetching countries:', error)
    return []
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
export const fetchArticles = async (language = 'fa', categorySlug = null, guideCategoryId = null, country = null) => {
  try {
    // First try with selected language only
    let query = `*[_type == "article" && (language == $language || language == $languageUpper || !defined(language))`
    const params = { language, languageUpper: language.toUpperCase() }
    
    // Add category filter if provided
    if (categorySlug) {
      query += ` && $categorySlug in categories[]->slug.current`
      params.categorySlug = categorySlug
    }
    
    // Add country filter if provided
    // Include articles that match the country OR articles with no countries set (global content)
    if (country) {
      query += ` && (!defined(countries) || count(countries) == 0 || $countryCode in countries[]->code)`
      params.countryCode = country
    }
    
    // Add guideCategory filter if provided
    // If guideCategory is selected, ONLY show articles with that category (exclude general ones)
    if (guideCategoryId) {
      query += ` && guideCategory._ref == $guideCategoryId`
      params.guideCategoryId = guideCategoryId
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
    
    // If no results found and guideCategory is selected, try again with English as fallback
    if ((!articles || articles.length === 0) && guideCategoryId) {
      let fallbackQuery = `*[_type == "article" && (language == "en" || language == "EN" || !defined(language))`
      const fallbackParams = {}
      
      // Apply same category filter
      if (categorySlug) {
        fallbackQuery += ` && $categorySlug in categories[]->slug.current`
        fallbackParams.categorySlug = categorySlug
      }
      
      // Apply same country filter
      if (country) {
        fallbackQuery += ` && (!defined(countries) || count(countries) == 0 || $countryCode in countries[]->code)`
        fallbackParams.countryCode = country
      }
      
      // Apply guideCategory filter
      fallbackQuery += ` && guideCategory._ref == $guideCategoryId`
      fallbackParams.guideCategoryId = guideCategoryId
      
      fallbackQuery += `] | order(publishedAt desc) {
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
      
      articles = await sanityClient.fetch(fallbackQuery, fallbackParams)
    }
    
    // If no results, try without language filter at all
    if (!articles || articles.length === 0) {
      let queryNoLang = `*[_type == "article"`
      const paramsNoLang = {}
      
      if (categorySlug) {
        queryNoLang += ` && $categorySlug in categories[]->slug.current`
        paramsNoLang.categorySlug = categorySlug
      }
      
      // Apply country filter if provided
      if (country) {
        queryNoLang += ` && (!defined(countries) || count(countries) == 0 || $countryCode in countries[]->code)`
        paramsNoLang.countryCode = country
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

/** What people shared, once it is published in the Studio. `null` when it could not be loaded. */
export const fetchSharedPosts = async () => {
  try {
    return await sanityClient.fetch(
      `*[_type == "sharedPost" && kind in ["experience", "service"] && defined(title) && defined(body) && defined(sentAt)]
        | order(sentAt desc) [0...200] { _id, kind, title, body, city, name, contact, cost, sentAt }`,
    )
  } catch (error) {
    console.error('Error fetching shared texts:', error)
    return null
  }
}
