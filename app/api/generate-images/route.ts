import { NextRequest, NextResponse } from 'next/server'
import { Scene } from '@/lib/openai'

interface ImageResult {
  sceneIndex: number
  imageUrl: string
  prompt: string
}

// Fallback to OpenAI DALL-E if Leonardo.ai is not configured
async function generateImageWithOpenAI(prompt: string): Promise<string> {
  const OpenAI = require('openai').default
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

  const response = await openai.images.generate({
    model: 'dall-e-3',
    prompt: `Cinematic, inspiring, motivational scene: ${prompt}`,
    n: 1,
    size: '1024x1024',
    quality: 'standard',
  })

  return response.data[0].url
}

// Leonardo.ai integration
async function generateImageWithLeonardo(prompt: string): Promise<string> {
  if (!process.env.LEONARDO_API_KEY) {
    throw new Error('Leonardo API key not configured')
  }

  // Generate image using Leonardo.ai
  const generateResponse = await fetch('https://cloud.leonardo.ai/api/rest/v1/generations', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.LEONARDO_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt: `Cinematic, high quality, inspiring, motivational: ${prompt}`,
      num_images: 1,
      width: 1024,
      height: 768,
      modelId: 'b24e16ff-06e3-43eb-8d33-4416c2d75876', // Leonardo Diffusion XL
    }),
  })

  if (!generateResponse.ok) {
    throw new Error('Failed to generate image with Leonardo.ai')
  }

  const generateData = await generateResponse.json()
  const generationId = generateData.sdGenerationJob.generationId

  // Poll for completion
  let imageUrl = ''
  let attempts = 0
  const maxAttempts = 30

  while (!imageUrl && attempts < maxAttempts) {
    await new Promise(resolve => setTimeout(resolve, 2000))

    const checkResponse = await fetch(
      `https://cloud.leonardo.ai/api/rest/v1/generations/${generationId}`,
      {
        headers: {
          'Authorization': `Bearer ${process.env.LEONARDO_API_KEY}`,
        },
      }
    )

    if (checkResponse.ok) {
      const checkData = await checkResponse.json()
      if (checkData.generations_by_pk?.status === 'COMPLETE') {
        imageUrl = checkData.generations_by_pk.generated_images[0]?.url
      }
    }

    attempts++
  }

  if (!imageUrl) {
    throw new Error('Image generation timed out')
  }

  return imageUrl
}

export async function POST(request: NextRequest) {
  try {
    const { scenes }: { scenes: Scene[] } = await request.json()

    if (!scenes || scenes.length === 0) {
      return NextResponse.json(
        { error: 'No scenes provided' },
        { status: 400 }
      )
    }

    const images: ImageResult[] = []

    // Generate images for each scene
    for (let i = 0; i < scenes.length; i++) {
      const scene = scenes[i]

      try {
        let imageUrl: string

        // Try Leonardo.ai first, fall back to OpenAI DALL-E
        if (process.env.LEONARDO_API_KEY) {
          try {
            imageUrl = await generateImageWithLeonardo(scene.imagePrompt)
          } catch (error) {
            console.log('Leonardo.ai failed, falling back to DALL-E')
            imageUrl = await generateImageWithOpenAI(scene.imagePrompt)
          }
        } else {
          imageUrl = await generateImageWithOpenAI(scene.imagePrompt)
        }

        images.push({
          sceneIndex: i,
          imageUrl,
          prompt: scene.imagePrompt,
        })
      } catch (error) {
        console.error(`Error generating image for scene ${i}:`, error)
        // Use a placeholder image as fallback
        images.push({
          sceneIndex: i,
          imageUrl: `https://via.placeholder.com/1024x768/667eea/ffffff?text=Scene+${i + 1}`,
          prompt: scene.imagePrompt,
        })
      }
    }

    return NextResponse.json({ images })
  } catch (error: any) {
    console.error('Error generating images:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate images' },
      { status: 500 }
    )
  }
}
