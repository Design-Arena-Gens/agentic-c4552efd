'use client'

import { motion } from 'framer-motion'

interface ProcessingStatusProps {
  currentStep: string
  progress: number
}

export default function ProcessingStatus({
  currentStep,
  progress,
}: ProcessingStatusProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="mt-6 p-6 bg-white/90 backdrop-blur-sm rounded-xl"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-gray-800">{currentStep}</h3>
          <span className="text-sm font-medium text-primary">{progress}%</span>
        </div>

        <div className="relative h-3 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="absolute h-full bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <svg
            className="animate-spin h-4 w-4 text-primary"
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
          <span>This may take a minute... Creating your masterpiece!</span>
        </div>
      </div>
    </motion.div>
  )
}
