import { NextRequest, NextResponse } from 'next/server'
import { generateScenesFromStory } from '@/lib/openai'

export async function POST(request: NextRequest) {
  try {
    const { story } = await request.json()

    if (!story || story.trim().length < 50) {
      return NextResponse.json(
        { error: 'Story is too short. Please provide more details.' },
        { status: 400 }
      )
    }

    const scenes = await generateScenesFromStory(story)

    if (!scenes || scenes.length === 0) {
      return NextResponse.json(
        { error: 'Failed to generate scenes from your story' },
        { status: 500 }
      )
    }

    return NextResponse.json({ scenes })
  } catch (error: any) {
    console.error('Error generating scenes:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate scenes' },
      { status: 500 }
    )
  }
}
