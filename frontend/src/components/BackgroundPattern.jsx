const BackgroundPattern = ({ variant = "default" }) => {
  const patterns = {
    default: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-500" />
        
        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-20 w-4 h-4 bg-purple-400/30 rotate-45 animate-bounce" />
        <div className="absolute top-40 right-32 w-6 h-6 bg-pink-400/30 rounded-full animate-pulse" />
        <div className="absolute bottom-32 left-40 w-3 h-3 bg-blue-400/30 rotate-12 animate-spin" style={{animationDuration: '8s'}} />
        <div className="absolute bottom-20 right-20 w-5 h-5 bg-emerald-400/30 rotate-45 animate-bounce delay-300" />
      </div>
    ),
    
    hero: (
      <div className="absolute inset-0 overflow-hidden">
        {/* Large gradient orbs */}
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-r from-emerald-600/15 to-teal-600/15 rounded-full blur-3xl animate-pulse delay-500" />
        </div>
        
        {/* Network pattern */}
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100">
          <defs>
            <pattern id="network" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1" fill="currentColor" className="text-purple-400" />
              <line x1="10" y1="10" x2="20" y2="10" stroke="currentColor" strokeWidth="0.5" className="text-purple-400/50" />
              <line x1="10" y1="10" x2="10" y2="20" stroke="currentColor" strokeWidth="0.5" className="text-purple-400/50" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#network)" />
        </svg>
      </div>
    ),
    
    minimal: (
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-purple-400/40 rounded-full animate-ping" />
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-pink-400/40 rounded-full animate-ping delay-1000" />
        <div className="absolute bottom-1/4 left-3/4 w-3 h-3 bg-blue-400/30 rounded-full animate-pulse" />
      </div>
    )
  }

  return patterns[variant] || patterns.default
}

export default BackgroundPattern