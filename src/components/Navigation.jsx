function Navigation() {
  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200/60 shadow-sm">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-lg sm:text-xl font-bold bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 bg-clip-text text-transparent hover:opacity-80 active:opacity-70 transition-opacity touch-manipulation"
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

