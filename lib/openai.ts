import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export interface Scene {
  title: string
  description: string
  imagePrompt: string
  narration: string
  duration: number
}

export async function generateScenesFromStory(story: string): Promise<Scene[]> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      {
        role: 'system',
        content: `You are an expert storyteller and motivational content creator. Analyze the user's story and break it down into 3-5 powerful scenes that will create an inspiring motivational video. Each scene should capture a key moment or lesson from the story.

For each scene, provide:
1. A compelling title
2. A brief description of what happens
3. A detailed image prompt for AI image generation (vivid, cinematic, inspiring)
4. A motivational narration script (1-2 sentences, powerful and inspiring)
5. Duration in seconds (5-15 seconds per scene)

Respond with valid JSON only, no other text.`,
      },
      {
        role: 'user',
        content: `Create 3-5 motivational scenes from this story:\n\n${story}`,
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.8,
  })

  const content = response.choices[0].message.content
  if (!content) throw new Error('No response from OpenAI')

  const result = JSON.parse(content)
  return result.scenes || []
}

export async function improveImagePrompt(prompt: string): Promise<string> {
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [
      {
        role: 'system',
        content: 'You are an expert at crafting detailed prompts for AI image generation. Enhance the given prompt to be more vivid, cinematic, and inspiring while keeping it concise (under 200 characters).',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    max_tokens: 100,
  })

  return response.choices[0].message.content || prompt
}

export default openai
