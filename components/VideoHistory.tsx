'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface Video {
  id: string
  url: string
  title: string
  timestamp: number
}

export default function VideoHistory() {
  const [videos, setVideos] = useState<Video[]>([])
  const [showHistory, setShowHistory] = useState(false)

  useEffect(() => {
    // Load videos from local storage
    const stored = localStorage.getItem('motivational-videos')
    if (stored) {
      setVideos(JSON.parse(stored))
    }
  }, [])

  if (videos.length === 0) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="glass-effect rounded-2xl p-6 shadow-2xl"
    >
      <button
        onClick={() => setShowHistory(!showHistory)}
        className="w-full flex items-center justify-between text-white font-semibold text-lg mb-4"
      >
        <span>📚 Your Video Library ({videos.length})</span>
        <motion.svg
          animate={{ rotate: showHistory ? 180 : 0 }}
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </motion.svg>
      </button>

      <AnimatePresence>
        {showHistory && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="space-y-3 overflow-hidden"
          >
            {videos.map((video, index) => (
              <motion.div
                key={video.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/90 backdrop-blur-sm rounded-lg p-4 hover:bg-white transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-800">{video.title}</h4>
                    <p className="text-sm text-gray-500">
                      {new Date(video.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                  <a
                    href={video.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium"
                  >
                    Watch
                  </a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
