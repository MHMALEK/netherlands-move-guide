function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-lg sm:text-xl font-medium text-gray-900 hover:text-gray-700 transition-colors touch-manipulation"
            >
              ExpatsFriends
            </button>
          </div>

          {/* Future: Support and Contribution Links */}
          {/* TODO: Add Telegram and Email links for support and contribution */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Placeholder for future links */}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navigation

