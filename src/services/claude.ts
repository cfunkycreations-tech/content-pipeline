export type OutputType = 'twitter' | 'linkedin' | 'email' | 'blog';

export interface GeneratedOutput {
  type: OutputType;
  label: string;
  icon: string;
  content: string;
}

const PROMPTS: Record<OutputType, (transcript: string, topic: string) => string> = {
  twitter: (transcript, topic) => `You are a viral social media strategist. Based on the YouTube transcript below, generate a Twitter/X thread of 5 tweets.

Rules:
- Tweet 1 must be a punchy hook that stops the scroll (no fluff, no "In this video...")
- Each tweet under 280 characters
- Use line breaks for readability
- End with a CTA tweet (follow, retweet, or reply)
- Format: number each tweet like 1/ 2/ 3/ etc.
- Match the energy and tone of the source content
- Pull the single best insight, stat, or quote as a standalone tweet

Topic/Title: ${topic}

Transcript:
${transcript.slice(0, 4000)}`,

  linkedin: (transcript, topic) => `You are a LinkedIn content strategist who writes posts that get real engagement — not corporate fluff.

Based on the YouTube transcript below, write a single LinkedIn post.

Rules:
- Open with a bold one-liner (no "Excited to share..." or "I'm humbled...")
- Use short paragraphs (1-2 sentences max)
- Include 3-5 key takeaways or insights from the content
- End with a genuine question that invites comments
- Add 5 relevant hashtags at the bottom
- Aim for 200-300 words total

Topic/Title: ${topic}

Transcript:
${transcript.slice(0, 4000)}`,

  email: (transcript, topic) => `You are an email newsletter writer known for high open rates and engaged subscribers.

Based on the YouTube transcript below, write a newsletter email.

Format:
- Subject line (make it compelling — curiosity, benefit, or specificity)
- Preview text (the line that shows in inbox before opening, under 90 chars)
- Email body with:
  • Conversational opening (1-2 sentences, first person)
  • 3 key insights or takeaways from the video (with brief explanation of each)
  • A "this week's action item" — one concrete thing the reader can do
  • Closing + CTA to watch the full video

Aim for scannable, human, and genuinely useful. No filler.

Topic/Title: ${topic}

Transcript:
${transcript.slice(0, 4000)}`,

  blog: (transcript, topic) => `You are a skilled content writer who turns video transcripts into polished, SEO-friendly blog posts.

Based on the YouTube transcript below, write a complete blog post.

Structure:
- Title (H1) — compelling and SEO-friendly
- Introduction (2-3 sentences, hook the reader and state what they'll learn)
- 3-4 main sections with H2 headings
- Each section: 2-3 paragraphs of clear, helpful prose
- Conclusion with a key takeaway and CTA
- Meta description at the end (under 155 chars, for SEO)

Style: Informative but conversational. No jargon without explanation. Active voice. Write for humans first, search engines second.

Topic/Title: ${topic}

Transcript:
${transcript.slice(0, 6000)}`,
};

const OUTPUT_META: Record<OutputType, { label: string; icon: string }> = {
  twitter:  { label: 'Twitter / X Thread', icon: '𝕏' },
  linkedin: { label: 'LinkedIn Post',       icon: 'in' },
  email:    { label: 'Email Newsletter',    icon: '✉' },
  blog:     { label: 'Blog Post',           icon: '✍' },
};

export async function generateContent(
  transcript: string,
  topic: string,
  types: OutputType[]
): Promise<GeneratedOutput[]> {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY;
  if (!apiKey) throw new Error('Missing VITE_ANTHROPIC_API_KEY in .env');

  const results = await Promise.all(
    types.map(async (type): Promise<GeneratedOutput> => {
      const prompt = PROMPTS[type](transcript, topic);

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01',
          'anthropic-dangerous-direct-browser-access': 'true',
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1200,
          messages: [{ role: 'user', content: prompt }],
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error?.message || `API error for ${type}`);
      }

      const data = await response.json();
      const content = data.content[0]?.text ?? '';

      return {
        type,
        label: OUTPUT_META[type].label,
        icon: OUTPUT_META[type].icon,
        content,
      };
    })
  );

  return results;
}
