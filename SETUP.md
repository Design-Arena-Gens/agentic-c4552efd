# 🚀 Setup Instructions

## Your App is Live!

**URL**: https://agentic-c4552efd.vercel.app

## ⚠️ Important: Configure API Keys

The app is deployed but needs API keys to function. You need to add environment variables in Vercel:

### Required Configuration

1. Go to: https://vercel.com/arcada-agentic-models/agentic-c4552efd/settings/environment-variables

2. Add these environment variables:

#### **Required:**
- **OPENAI_API_KEY**: Your OpenAI API key (get from https://platform.openai.com/api-keys)
  - Used for: Story analysis, scene generation, image creation (DALL-E), and voice-over (TTS)

#### **Optional (for enhanced features):**
- **LEONARDO_API_KEY**: Leonardo.ai API key (get from https://leonardo.ai)
  - Used for: Premium image generation (falls back to DALL-E if not provided)

- **NEXT_PUBLIC_FIREBASE_API_KEY**: Firebase configuration
- **NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN**: Firebase configuration
- **NEXT_PUBLIC_FIREBASE_PROJECT_ID**: Firebase configuration
- **NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET**: Firebase configuration
- **NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID**: Firebase configuration
- **NEXT_PUBLIC_FIREBASE_APP_ID**: Firebase configuration
  - Used for: Storing generated videos persistently

3. After adding the variables, redeploy:
```bash
vercel deploy --prod
```

## Testing Without API Keys

The app will load but show errors when generating videos without API keys configured. To test locally with your keys:

1. Create a `.env` file with your keys
2. Run `npm run dev`
3. Open http://localhost:3000

## Features

✅ Modern, mobile-friendly UI
✅ AI-powered story analysis
✅ Automatic scene generation (3-5 scenes)
✅ AI image generation for each scene
✅ Natural voice-over generation
✅ Video slideshow creation
✅ Download & share capabilities
✅ Video history/library

## How It Works

1. **User enters a story** (50-2000 characters)
2. **AI analyzes** and creates 3-5 motivational scenes
3. **Images generated** for each scene using Leonardo.ai or DALL-E
4. **Voice-over created** with OpenAI TTS
5. **Video assembled** combining images and audio
6. **Ready to download** and share!

## API Costs Estimate

- OpenAI GPT-4: ~$0.03-0.06 per story
- OpenAI DALL-E 3: ~$0.04-0.08 per image (3-5 images)
- OpenAI TTS: ~$0.015 per 1000 characters
- **Total per video**: ~$0.30-0.50

## Tech Stack

- Next.js 14 (React)
- TypeScript
- Tailwind CSS
- Framer Motion
- OpenAI API (GPT-4, DALL-E 3, TTS)
- Leonardo.ai (optional)
- Firebase (optional, for storage)

## Support

For issues, check the console logs in Vercel:
```bash
vercel logs agentic-c4552efd.vercel.app
```

## Next Steps

1. ✅ App is deployed
2. ⬜ Add OPENAI_API_KEY to Vercel
3. ⬜ Redeploy
4. ⬜ Test the app
5. ⬜ (Optional) Add Firebase for persistent storage
6. ⬜ (Optional) Add Leonardo.ai for better images

---

Made with ❤️ using AI
