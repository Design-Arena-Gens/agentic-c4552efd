'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface VideoPlayerProps {
  videoUrl: string
  story: string
}

export default function VideoPlayer({ videoUrl, story }: VideoPlayerProps) {
  const [showShareMenu, setShowShareMenu] = useState(false)

  const handleDownload = () => {
    const a = document.createElement('a')
    a.href = videoUrl
    a.download = `motivational-video-${Date.now()}.mp4`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'My Motivational Story',
          text: story.substring(0, 100) + '...',
          url: videoUrl,
        })
      } catch (err) {
        console.log('Share cancelled')
      }
    } else {
      setShowShareMenu(true)
    }
  }

  const copyLink = () => {
    navigator.clipboard.writeText(videoUrl)
    alert('Link copied to clipboard!')
    setShowShareMenu(false)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mt-6 space-y-4"
    >
      <div className="relative rounded-xl overflow-hidden bg-black shadow-2xl">
        <video
          src={videoUrl}
          controls
          autoPlay
          className="w-full max-h-[500px] object-contain"
        >
          Your browser does not support video playback.
        </video>
      </div>

      <div className="flex flex-wrap gap-3">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleDownload}
          className="flex-1 min-w-[140px] py-3 px-4 bg-white hover:bg-gray-50 text-gray-800 font-semibold rounded-lg shadow-md transition-colors flex items-center justify-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          Download
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleShare}
          className="flex-1 min-w-[140px] py-3 px-4 bg-primary hover:bg-primary/90 text-white font-semibold rounded-lg shadow-md transition-colors flex items-center justify-center gap-2"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
            />
          </svg>
          Share
        </motion.button>
      </div>

      {showShareMenu && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="p-4 bg-white rounded-lg shadow-lg"
        >
          <h4 className="font-semibold text-gray-800 mb-3">Share your video</h4>
          <div className="space-y-2">
            <button
              onClick={copyLink}
              className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors text-left"
            >
              📋 Copy Link
            </button>
            <button
              onClick={() => setShowShareMenu(false)}
              className="w-full py-2 px-4 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-lg transition-colors"
            >
              Cancel
            </button>
          </div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-white"
      >
        <p className="font-medium">✅ Your motivational video is ready!</p>
        <p className="text-sm text-white/80 mt-1">
          Video saved to your library and available for download anytime.
        </p>
      </motion.div>
    </motion.div>
  )
}
