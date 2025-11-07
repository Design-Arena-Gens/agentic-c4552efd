'use client'

import { motion } from 'framer-motion'

interface StoryInputProps {
  value: string
  onChange: (value: string) => void
  onGenerate: () => void
  isProcessing: boolean
}

export default function StoryInput({
  value,
  onChange,
  onGenerate,
  isProcessing,
}: StoryInputProps) {
  const characterCount = value.length
  const maxCharacters = 2000

  return (
    <div className="space-y-4">
      <div className="relative">
        <label htmlFor="story" className="block text-white font-semibold mb-2 text-lg">
          📖 Write Your Story
        </label>
        <textarea
          id="story"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Once upon a time, there was a young person who faced incredible challenges but never gave up..."
          className="w-full h-64 p-4 rounded-xl bg-white/90 backdrop-blur-sm border-2 border-white/30 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none text-gray-800 placeholder-gray-500"
          maxLength={maxCharacters}
          disabled={isProcessing}
        />
        <div className="absolute bottom-3 right-3 text-sm text-gray-500 bg-white/80 px-2 py-1 rounded">
          {characterCount}/{maxCharacters}
        </div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onGenerate}
        disabled={isProcessing || !value.trim()}
        className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all ${
          isProcessing || !value.trim()
            ? 'bg-gray-400 cursor-not-allowed text-gray-200'
            : 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-xl'
        }`}
      >
        {isProcessing ? (
          <span className="flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-5 w-5"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Generating Your Video...
          </span>
        ) : (
          '🎬 Generate Video Explanation'
        )}
      </motion.button>

      {value.trim() && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-white/70 text-sm text-center"
        >
          We&apos;ll analyze your story and create 3-5 scenes with visuals and voice-over
        </motion.p>
      )}
    </div>
  )
}
