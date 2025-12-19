import { motion } from 'framer-motion'

const ModernCard = ({ 
  children, 
  className = "", 
  hover = true, 
  glow = false,
  gradient = "from-violet-900/20 via-purple-900/30 to-fuchsia-900/20"
}) => {
  return (
    <motion.div
      whileHover={hover ? { scale: 1.02, y: -5 } : {}}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`
        relative overflow-hidden rounded-3xl
        bg-gradient-to-br ${gradient}
        backdrop-blur-xl border border-white/10
        shadow-2xl shadow-purple-500/10
        ${glow ? 'shadow-purple-500/25' : ''}
        ${hover ? 'hover:shadow-purple-500/30 hover:border-purple-400/30' : ''}
        ${className}
      `}
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-pink-600/5 to-blue-600/5 opacity-0 hover:opacity-100 transition-opacity duration-500" />
      
      {/* Glass effect overlay */}
      <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-sm" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
      
      {/* Subtle border glow */}
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-blue-500/20 opacity-0 hover:opacity-100 transition-opacity duration-300 blur-sm -z-10" />
    </motion.div>
  )
}

export default ModernCard