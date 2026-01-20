import { useState, useMemo } from 'react'
import { useLocale } from '../contexts/LocaleContext'
import { useTranslations } from '../utils/translations'

function SearchBar({ items, onItemClick }) {
  const { language, isRTL } = useLocale()
  const t = useTranslations(language)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return []
    
    const query = searchQuery.toLowerCase()
    return items.filter(item => {
      const titleMatch = item.title?.toLowerCase().includes(query)
      const summaryMatch = item.summary?.toLowerCase().includes(query)
      
      // Handle description - it might be a PortableText object or string
      let descriptionMatch = false
      if (typeof item.description === 'string') {
        descriptionMatch = item.description.toLowerCase().includes(query)
      } else if (Array.isArray(item.description)) {
        // PortableText is an array, extract text from blocks
        const descriptionText = item.description
          .map(block => {
            if (block._type === 'block' && block.children) {
              return block.children.map(child => child.text || '').join(' ')
            }
            return ''
          })
          .join(' ')
          .toLowerCase()
        descriptionMatch = descriptionText.includes(query)
      }
      
      return titleMatch || summaryMatch || descriptionMatch
    }).slice(0, 10) // Limit to 10 results
  }, [searchQuery, items])

  const handleItemClick = (item) => {
    onItemClick(item)
    setSearchQuery('')
  }

  return (
    <div className="relative">
      <div className={`relative ${isRTL ? 'flex-row-reverse' : 'flex-row'} flex items-center`}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={t('searchPlaceholder')}
          className={`
            w-full px-4 py-3 pl-10 pr-10 rounded-lg border border-gray-300 bg-white shadow-sm
            focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400
            text-sm transition-all
            ${isRTL ? 'text-right' : 'text-left'}
          `}
        />
        <svg 
          className={`absolute w-5 h-5 text-gray-400 ${isRTL ? 'right-3' : 'left-3'}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className={`absolute ${isRTL ? 'left-3' : 'right-3'} text-gray-400 hover:text-gray-600`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Search Results Dropdown */}
      {searchQuery && filteredItems.length > 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded-lg border border-gray-200 shadow-lg max-h-96 overflow-y-auto">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleItemClick(item)}
              className={`
                w-full px-4 py-3 hover:bg-gray-50 transition-colors
                border-b border-gray-100 last:border-b-0
                ${isRTL ? 'text-right' : 'text-left'}
              `}
            >
              <div className="font-medium text-gray-900">{item.title}</div>
              {item.summary && (
                <div className="text-sm text-gray-600 mt-1 line-clamp-2">{item.summary}</div>
              )}
            </button>
          ))}
        </div>
      )}

      {searchQuery && filteredItems.length === 0 && (
        <div className="absolute z-50 w-full mt-2 bg-white rounded border border-gray-200 shadow-lg p-4 text-center text-gray-500">
          {t('noResults')}
        </div>
      )}
    </div>
  )
}

export default SearchBar

