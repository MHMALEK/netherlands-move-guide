import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { fetchPosts, fetchCategories, urlFor } from '../services/api'

function InterestingFacts() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('همه')
  const [posts, setPosts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true)
        const [postsData, categoriesData] = await Promise.all([
          fetchPosts('fa'),
          fetchCategories('fa')
        ])
        console.log('Loaded posts:', postsData)
        console.log('Loaded categories:', categoriesData)
        setPosts(postsData || [])
        setCategories(categoriesData || [])
      } catch (error) {
        console.error('Error loading data:', error)
        setPosts([])
        setCategories([])
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  // Get unique categories from posts
  const allCategories = ['همه', ...new Set(posts.map(post => post.category).filter(Boolean))]

  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.title?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'همه' || post.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  // Helper function to get excerpt from content
  const getExcerpt = (post) => {
    if (post.excerpt) return post.excerpt
    
    // Try content first, then body (for backward compatibility)
    const contentData = post.content || post.body
    
    // Try to extract text from Portable Text content
    if (contentData && Array.isArray(contentData)) {
      const textBlocks = contentData
        .filter(block => block._type === 'block' && block.children)
        .map(block => 
          block.children
            .filter(child => child._type === 'span')
            .map(span => span.text)
            .join('')
        )
        .join(' ')
      
      return textBlocks.substring(0, 150) + (textBlocks.length > 150 ? '...' : '')
    }
    
    return ''
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="text-center py-12 text-gray-500">
          <p>در حال بارگذاری...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">نکات جالب درباره هلند</h2>
        
        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <input
              type="text"
              placeholder="جستجو در نکات جالب..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <svg 
              className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Posts List */}
          <div className="lg:col-span-3">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-12 text-gray-500">
                <p className="mb-4">پستی یافت نشد</p>
                {posts.length === 0 && (
                  <p className="text-sm text-gray-400">
                    لطفاً در Sanity Studio پست جدیدی ایجاد کنید
                  </p>
                )}
                {posts.length > 0 && filteredPosts.length === 0 && (
                  <p className="text-sm text-gray-400">
                    هیچ پستی با فیلترهای انتخابی یافت نشد
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredPosts.map(post => {
                  const imageUrl = post.mainImage ? urlFor(post.mainImage).width(800).url() : null
                  const excerpt = getExcerpt(post)
                  
                  return (
                    <div key={post._id} className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                      {imageUrl && (
                      <div className="h-48 overflow-hidden">
                        <img 
                            src={imageUrl} 
                            alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900 mb-1">
                              {post.title}
                          </h3>
                            {post.category && (
                          <span className="inline-block px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                                {post.category}
                          </span>
                            )}
                          </div>
                      </div>
                      
                        {excerpt && (
                      <p className="text-gray-700 mb-3">
                            {excerpt}
                      </p>
                        )}
                      
                        <Link
                          to={`/post/${post.slug?.current || post.slug}`}
                        className="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center"
                      >
                            <span>ادامه مطلب</span>
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </Link>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>

          {/* Categories Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-lg p-4 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">دسته‌بندی‌ها</h3>
              <div className="space-y-2">
                {allCategories.map(category => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`w-full text-right px-3 py-2 rounded-lg transition-colors ${
                      selectedCategory === category
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    {category}
                    {category !== 'همه' && (
                      <span className="mr-2 text-xs opacity-75">
                        ({posts.filter(p => p.category === category).length})
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InterestingFacts

