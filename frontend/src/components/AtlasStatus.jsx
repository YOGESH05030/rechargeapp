import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, CheckCircle, Clock, ExternalLink } from 'lucide-react'
import { healthCheck } from '../api/api'

const AtlasStatus = () => {
  const [status, setStatus] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAtlasStatus()
    const interval = setInterval(checkAtlasStatus, 10000) // Check every 10 seconds
    return () => clearInterval(interval)
  }, [])

  const checkAtlasStatus = async () => {
    try {
      const response = await healthCheck()
      const data = response.data
      setStatus(data)
    } catch (error) {
      setStatus({
        server: 'offline',
        database: 'disconnected',
        message: 'Backend server not running'
      })
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center space-x-2 px-4 py-2 bg-yellow-500/20 text-yellow-300 rounded-xl">
        <Clock className="h-4 w-4 animate-spin" />
        <span>Checking Atlas...</span>
      </div>
    )
  }

  const isConnected = status?.database === 'connected'
  const isServerOnline = status?.server === 'online'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-4"
    >
      {/* Status Badge */}
      <div className={`flex items-center space-x-2 px-4 py-2 rounded-xl ${
        isConnected 
          ? 'bg-green-500/20 text-green-300' 
          : isServerOnline 
          ? 'bg-yellow-500/20 text-yellow-300'
          : 'bg-red-500/20 text-red-300'
      }`}>
        {isConnected ? (
          <>
            <CheckCircle className="h-4 w-4" />
            <span>✅ Atlas Connected</span>
          </>
        ) : isServerOnline ? (
          <>
            <Clock className="h-4 w-4 animate-pulse" />
            <span>🔄 Atlas Connecting...</span>
          </>
        ) : (
          <>
            <AlertCircle className="h-4 w-4" />
            <span>❌ Server Offline</span>
          </>
        )}
      </div>

      {/* Atlas Connection Issue Help */}
      {isServerOnline && !isConnected && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-orange-500/10 border border-orange-500/30 rounded-xl"
        >
          <h3 className="text-orange-300 font-bold mb-2 flex items-center">
            <AlertCircle className="h-4 w-4 mr-2" />
            Atlas Connection Issue
          </h3>
          <p className="text-orange-200 text-sm mb-3">
            MongoDB Atlas connection failed. This is likely an IP whitelist issue.
          </p>
          <div className="space-y-2 text-sm text-orange-100">
            <p className="font-medium">Quick Fix:</p>
            <ol className="list-decimal list-inside space-y-1 ml-2">
              <li>Go to MongoDB Atlas Dashboard</li>
              <li>Navigate to "Network Access"</li>
              <li>Click "Add IP Address"</li>
              <li>Add 0.0.0.0/0 (allow all IPs)</li>
              <li>Wait 2-3 minutes for changes</li>
            </ol>
          </div>
          <a
            href="https://cloud.mongodb.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1 mt-3 px-3 py-1 bg-orange-600 hover:bg-orange-700 rounded-lg text-white text-sm transition-colors"
          >
            <span>Open Atlas Dashboard</span>
            <ExternalLink className="h-3 w-3" />
          </a>
        </motion.div>
      )}

      {/* Server Offline Help */}
      {!isServerOnline && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl"
        >
          <h3 className="text-red-300 font-bold mb-2">Backend Server Offline</h3>
          <p className="text-red-200 text-sm mb-2">
            Start the backend server to connect to Atlas:
          </p>
          <code className="block p-2 bg-black/30 rounded text-green-400 text-sm">
            cd backend && npm run dev
          </code>
        </motion.div>
      )}
    </motion.div>
  )
}

export default AtlasStatus