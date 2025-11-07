import { NextRequest, NextResponse } from 'next/server'
import { Scene } from '@/lib/openai'

// Generate voice-over using OpenAI TTS
async function generateVoiceWithOpenAI(text: string): Promise<Buffer> {
  const OpenAI = require('openai').default
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

  const mp3 = await openai.audio.speech.create({
    model: 'tts-1',
    voice: 'onyx', // Deep, motivational voice
    input: text,
    speed: 0.95, // Slightly slower for emphasis
  })

  const buffer = Buffer.from(await mp3.arrayBuffer())
  return buffer
}

// Generate voice-over using TTSMaker (free alternative)
async function generateVoiceWithTTSMaker(
  text: string,
  language: 'en' | 'hi' = 'en'
): Promise<string> {
  const voiceMap = {
    en: 'en-us-1', // US English male voice
    hi: 'hi-in-1', // Hindi voice
  }

  const response = await fetch('https://api.ttsmaker.com/v1/create-tts-order', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      token: process.env.TTSMAKER_API_KEY || 'free_token',
      text: text,
      voice_id: voiceMap[language],
      audio_format: 'mp3',
      audio_speed: 0.95,
      audio_volume: 0,
    }),
  })

  if (!response.ok) {
    throw new Error('TTSMaker API failed')
  }

  const data = await response.json()
  return data.audio_url
}

export async function POST(request: NextRequest) {
  try {
    const { scenes, language = 'en' }: { scenes: Scene[]; language?: 'en' | 'hi' } =
      await request.json()

    if (!scenes || scenes.length === 0) {
      return NextResponse.json({ error: 'No scenes provided' }, { status: 400 })
    }

    // Combine all narrations into one script
    const fullScript = scenes.map((scene, i) => {
      return `Scene ${i + 1}: ${scene.narration}`
    }).join(' ... ')

    let audioUrl: string

    try {
      // Use OpenAI TTS (preferred)
      const audioBuffer = await generateVoiceWithOpenAI(fullScript)

      // Convert buffer to base64 data URL
      const base64Audio = audioBuffer.toString('base64')
      audioUrl = `data:audio/mp3;base64,${base64Audio}`
    } catch (error) {
      console.error('OpenAI TTS failed, trying TTSMaker:', error)

      try {
        // Fallback to TTSMaker
        audioUrl = await generateVoiceWithTTSMaker(fullScript, language)
      } catch (ttsError) {
        console.error('TTSMaker also failed:', ttsError)
        // Return a silent audio as last resort
        audioUrl = 'data:audio/mp3;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjU4Ljc2LjEwMAAAAAAAAAAAAAAA//tQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAACAAABhADAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMDAwMD/////////////////////////////////AAAAATGF2YzU4LjEzAAAAAAAAAAAAAAAAJAAAAAAAAAAAhEgb+PAAAAAAAAD/+xBkAA/wAABpAAAACAAADSAAAAETEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'
      }
    }

    return NextResponse.json({ audioUrl })
  } catch (error: any) {
    console.error('Error generating voiceover:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate voiceover' },
      { status: 500 }
    )
  }
}
