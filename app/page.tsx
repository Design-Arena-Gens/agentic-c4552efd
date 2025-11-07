'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import StoryInput from '@/components/StoryInput'
import VideoPlayer from '@/components/VideoPlayer'
import ProcessingStatus from '@/components/ProcessingStatus'
import VideoHistory from '@/components/VideoHistory'

export default function Home() {
  const [story, setStory] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [currentStep, setCurrentStep] = useState('')
  const [progress, setProgress] = useState(0)
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleGenerateVideo = async () => {
    if (!story.trim()) {
      setError('Please enter your story first')
      return
    }

    setIsProcessing(true)
    setError(null)
    setVideoUrl(null)
    setProgress(0)

    try {
      // Step 1: Analyze story and generate scenes
      setCurrentStep('Analyzing your story...')
      setProgress(10)

      const scenesResponse = await fetch('/api/generate-scenes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ story }),
      })

      if (!scenesResponse.ok) {
        throw new Error('Failed to generate scenes')
      }

      const { scenes } = await scenesResponse.json()
      setProgress(25)

      // Step 2: Generate images for each scene
      setCurrentStep('Creating visuals for your story...')
      const imagesResponse = await fetch('/api/generate-images', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenes }),
      })

      if (!imagesResponse.ok) {
        throw new Error('Failed to generate images')
      }

      const { images } = await imagesResponse.json()
      setProgress(50)

      // Step 3: Generate voice-over
      setCurrentStep('Generating motivational voice-over...')
      const voiceResponse = await fetch('/api/generate-voiceover', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scenes }),
      })

      if (!voiceResponse.ok) {
        throw new Error('Failed to generate voice-over')
      }

      const { audioUrl } = await voiceResponse.json()
      setProgress(75)

      // Step 4: Create video
      setCurrentStep('Combining everything into your video...')
      const videoResponse = await fetch('/api/create-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ images, audioUrl, scenes, story }),
      })

      if (!videoResponse.ok) {
        throw new Error('Failed to create video')
      }

      const { videoUrl: generatedVideoUrl } = await videoResponse.json()
      setProgress(100)
      setVideoUrl(generatedVideoUrl)
      setCurrentStep('Video ready!')

    } catch (err: any) {
      setError(err.message || 'An error occurred while generating your video')
      console.error('Error generating video:', err)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen gradient-bg py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            ✨ AI Motivational Story Generator
          </h1>
          <p className="text-white/80 text-lg">
            Transform your story into an inspiring video with AI
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="glass-effect rounded-2xl p-6 md:p-8 shadow-2xl mb-8"
        >
          <StoryInput
            value={story}
            onChange={setStory}
            onGenerate={handleGenerateVideo}
            isProcessing={isProcessing}
          />

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-red-500/20 border border-red-500/50 rounded-lg text-white"
            >
              <p className="font-medium">⚠️ {error}</p>
            </motion.div>
          )}

          <AnimatePresence>
            {isProcessing && (
              <ProcessingStatus
                currentStep={currentStep}
                progress={progress}
              />
            )}
          </AnimatePresence>

          <AnimatePresence>
            {videoUrl && (
              <VideoPlayer videoUrl={videoUrl} story={story} />
            )}
          </AnimatePresence>
        </motion.div>

        {/* Video History */}
        <VideoHistory />

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center text-white/60 text-sm"
        >
          <p>Powered by OpenAI, Leonardo.ai & Advanced AI Technologies</p>
        </motion.div>
      </div>
    </div>
  )
}
