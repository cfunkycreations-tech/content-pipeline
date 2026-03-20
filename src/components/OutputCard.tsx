import { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import type { GeneratedOutput } from '../services/claude';

interface Props {
  output: GeneratedOutput;
  index: number;
}

export function OutputCard({ output, index }: Props) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(output.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const accentColors: Record<string, string> = {
    twitter:  'var(--accent-x)',
    linkedin: 'var(--accent-li)',
    email:    'var(--accent-email)',
    blog:     'var(--accent-blog)',
  };

  const accent = accentColors[output.type] ?? 'var(--accent-x)';

  return (
    <div
      className="output-card"
      style={{
        '--card-accent': accent,
        animationDelay: `${index * 0.12}s`,
      } as React.CSSProperties}
    >
      {/* Card header */}
      <div className="card-header">
        <div className="type-badge" style={{ color: accent }}>
          <span className="type-icon">{output.icon}</span>
          <span className="type-label">{output.label}</span>
        </div>
        <button
          className="copy-btn"
          onClick={handleCopy}
          title="Copy to clipboard"
        >
          {copied ? (
            <><Check size={13} /> Copied</>
          ) : (
            <><Copy size={13} /> Copy</>
          )}
        </button>
      </div>

      {/* Divider */}
      <div className="card-divider" style={{ background: accent }} />

      {/* Content */}
      <pre className="card-content">{output.content}</pre>
    </div>
  );
}
