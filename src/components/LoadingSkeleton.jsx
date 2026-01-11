function LoadingSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      {/* Hero Skeleton */}
      <div className="bg-gray-200 rounded-2xl h-64 sm:h-80"></div>
      
      {/* Timeline Skeleton */}
      <div className="bg-white rounded-2xl p-6 space-y-4">
        <div className="h-8 bg-gray-200 rounded w-3/4"></div>
        <div className="h-4 bg-gray-200 rounded w-full"></div>
        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        
        <div className="space-y-3 mt-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex gap-4">
              <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 rounded w-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default LoadingSkeleton

