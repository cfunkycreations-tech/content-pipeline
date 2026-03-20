# RepurposeAI — Content Repurposing Pipeline ⚡

An AI-powered content repurposing tool that transforms YouTube transcripts into multiple content formats simultaneously. Paste a transcript, select your outputs, and Claude generates a Twitter thread, LinkedIn post, email newsletter, and SEO blog post — all in parallel.

## Features

- **4 output formats in parallel** — Twitter/X thread, LinkedIn post, email newsletter, blog post
- **Claude claude-sonnet-4-20250514 powered** — format-specific prompts engineered for each output type
- **One-click copy** — copy any output to clipboard instantly
- **Sample transcript** — try the pipeline instantly without your own content
- **Word count tracking** — see transcript length at a glance
- **Selective generation** — toggle any combination of outputs
- **Responsive design** — works on desktop and mobile
- **Brutalist editorial UI** — built with React 19, TypeScript, Tailwind CSS, Vite

## Tech Stack

| Layer | Tech |
|-------|------|
| Frontend | React 19, TypeScript, Vite |
| Styling | Tailwind CSS |
| AI | Anthropic Claude claude-sonnet-4-20250514 (Messages API) |
| Fonts | Space Mono, Outfit |
| Icons | Lucide React |

## Architecture

```
YouTube Transcript + Topic
         │
         ▼
 Prompt Engineering Layer
 (format-specific prompts for each output type)
         │
         ▼
 Claude API (parallel requests)
 ┌───────────────────────────────────┐
 │  Twitter  │ LinkedIn │ Email │ Blog│
 └───────────────────────────────────┘
         │
         ▼
 Rendered Output Cards
 (copy-to-clipboard, scrollable previews)
```

All formats are generated in parallel using `Promise.all`, so generating all 4 pieces takes roughly the same time as generating 1.

## Getting Started

### Prerequisites
- Node.js v18+
- Anthropic API key ([get one here](https://console.anthropic.com))

### Installation

```bash
git clone https://github.com/cfunkycreations-tech/content-repurposing-pipeline
cd content-repurposing-pipeline
npm install
```

Create a `.env` file:
```bash
cp .env.example .env
# Add your Anthropic API key
```

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Usage

1. **Paste a transcript** — copy from YouTube Studio auto-captions, a transcription tool like Whisper, or Descript
2. **Enter the video title/topic** — used to guide the AI for better output
3. **Select output formats** — toggle Twitter, LinkedIn, Email, Blog (or all four)
4. **Hit Generate** — Claude processes all selected formats in parallel
5. **Copy and schedule** — copy each piece with one click

## Output Format Details

| Format | What You Get |
|--------|-------------|
| **Twitter / X Thread** | 5-tweet thread with scroll-stopping hook + CTA |
| **LinkedIn Post** | 200-300 word post with takeaways + engagement question |
| **Email Newsletter** | Subject line, preview text, body with 3 insights + action item |
| **Blog Post** | Full SEO-optimized article with H2 sections + meta description |

## Extending

**Add output formats:** Add a new entry to `OUTPUT_OPTIONS` in `App.tsx` and add the corresponding prompt in `claude.ts`.

**Use a different model:** Change the model string in `claude.ts` (`claude-haiku-4-5-20251001` for faster/cheaper, `claude-opus-4-6` for maximum quality).

**Add scheduling:** Connect to a scheduling API (Buffer, Hootsuite, Beehiiv) via REST after generation.

## License

MIT

---

Built by [CFunk Creations LLC](mailto:cfunkycreations@gmail.com) — Austin, TX
