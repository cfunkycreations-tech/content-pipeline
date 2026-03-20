import { useState } from 'react';
import { Zap, Loader2, RotateCcw, ChevronDown } from 'lucide-react';
import { generateContent, type OutputType, type GeneratedOutput } from './services/claude';
import { OutputCard } from './components/OutputCard';

const OUTPUT_OPTIONS: { type: OutputType; label: string; icon: string; desc: string }[] = [
  { type: 'twitter',  label: 'Twitter / X Thread', icon: '𝕏',  desc: '5-tweet thread with hook' },
  { type: 'linkedin', label: 'LinkedIn Post',       icon: 'in', desc: 'Engagement-optimized post' },
  { type: 'email',    label: 'Email Newsletter',    icon: '✉',  desc: 'Subject + full email body' },
  { type: 'blog',     label: 'Blog Post',           icon: '✍',  desc: 'SEO-ready long-form article' },
];

const SAMPLE_TRANSCRIPT = `Hey everyone, welcome back to the channel. Today we're talking about something I get asked about constantly — how do you actually build an audience from zero in 2024?

I spent the last six months studying 50 creators who went from nothing to 100,000 subscribers, and I found three patterns that almost all of them shared.

The first one is what I call "niche stacking." Instead of picking one topic, they picked two or three overlapping topics and owned that intersection. Think personal finance meets minimalism, or coding tutorials meets ADHD productivity. The intersection is less crowded and way more specific.

The second pattern is publishing cadence over quality. I know that sounds counterintuitive, but creators who posted consistently — even imperfectly — outperformed creators who posted polished content rarely. The algorithm rewards consistency, and your skills improve faster with reps.

The third pattern is what I call "borrowing authority." These creators collaborated or referenced established people in their niche early on. Not asking for shoutouts — actually creating useful content that referenced or featured those people. It's a much more sustainable version of networking.

The bottom line is: niche stacking, consistency, and borrowed authority. That's it. If I had to start over from zero today, those are the three things I would focus on exclusively for the first six months.

Thanks for watching, subscribe if you found this useful, and I'll see you in the next one.`;

export default function App() {
  const [transcript, setTranscript] = useState('');
  const [topic, setTopic] = useState('');
  const [selected, setSelected] = useState<OutputType[]>(['twitter', 'linkedin', 'email', 'blog']);
  const [outputs, setOutputs] = useState<GeneratedOutput[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState('');
  const [showSample, setShowSample] = useState(false);

  function toggleType(type: OutputType) {
    setSelected(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  }

  function loadSample() {
    setTranscript(SAMPLE_TRANSCRIPT);
    setTopic('How to Grow a YouTube Channel from Zero in 2024');
    setShowSample(false);
  }

  async function handleGenerate() {
    if (!transcript.trim() || !topic.trim() || selected.length === 0) return;
    setOutputs([]);
    setError('');
    setLoading(true);
    setProgress(`Generating ${selected.length} content piece${selected.length > 1 ? 's' : ''} with Claude...`);

    try {
      const results = await generateContent(transcript, topic, selected);
      setOutputs(results);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Generation failed');
    } finally {
      setLoading(false);
      setProgress('');
    }
  }

  function reset() {
    setOutputs([]);
    setTranscript('');
    setTopic('');
    setError('');
    setSelected(['twitter', 'linkedin', 'email', 'blog']);
  }

  const wordCount = transcript.trim().split(/\s+/).filter(Boolean).length;
  const canGenerate = transcript.trim().length > 50 && topic.trim().length > 0 && selected.length > 0 && !loading;

  return (
    <div className="app-root">
      {/* Header */}
      <header className="app-header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-icon"><Zap size={16} fill="currentColor" /></div>
            <div>
              <h1 className="brand-name">RepurposeAI</h1>
              <p className="brand-sub">Content Repurposing Pipeline</p>
            </div>
          </div>
          {outputs.length > 0 && (
            <button className="reset-btn" onClick={reset}>
              <RotateCcw size={13} /> New session
            </button>
          )}
        </div>
      </header>

      <main className="app-main">
        {/* Left panel — Input */}
        <section className="input-panel">
          {/* Topic */}
          <div className="field-group">
            <label className="field-label">Video Title / Topic</label>
            <input
              className="field-input"
              placeholder="e.g. How to Build a 6-Figure Freelance Business"
              value={topic}
              onChange={e => setTopic(e.target.value)}
            />
          </div>

          {/* Transcript */}
          <div className="field-group" style={{ flex: 1 }}>
            <div className="field-label-row">
              <label className="field-label">YouTube Transcript</label>
              <div className="field-meta">
                <span className="word-count">{wordCount > 0 ? `${wordCount.toLocaleString()} words` : ''}</span>
                <button
                  className="sample-toggle"
                  onClick={() => setShowSample(s => !s)}
                >
                  Load sample <ChevronDown size={11} style={{ transform: showSample ? 'rotate(180deg)' : 'none', transition: '0.2s' }} />
                </button>
              </div>
            </div>
            {showSample && (
              <div className="sample-banner">
                <span>Load a sample transcript to try the pipeline instantly.</span>
                <button className="sample-load-btn" onClick={loadSample}>Load sample →</button>
              </div>
            )}
            <textarea
              className="transcript-area"
              placeholder="Paste your YouTube transcript here. Copy it from YouTube Studio, a transcription tool, or paste the auto-generated captions..."
              value={transcript}
              onChange={e => setTranscript(e.target.value)}
            />
          </div>

          {/* Output type selector */}
          <div className="field-group">
            <label className="field-label">Generate</label>
            <div className="type-grid">
              {OUTPUT_OPTIONS.map(opt => (
                <button
                  key={opt.type}
                  className={`type-toggle ${selected.includes(opt.type) ? 'active' : ''}`}
                  onClick={() => toggleType(opt.type)}
                  data-type={opt.type}
                >
                  <span className="toggle-icon">{opt.icon}</span>
                  <div>
                    <div className="toggle-label">{opt.label}</div>
                    <div className="toggle-desc">{opt.desc}</div>
                  </div>
                  <div className="toggle-check">{selected.includes(opt.type) ? '✓' : ''}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Generate button */}
          <button
            className="generate-btn"
            onClick={handleGenerate}
            disabled={!canGenerate}
          >
            {loading ? (
              <><Loader2 size={16} className="spin" /> {progress}</>
            ) : (
              <><Zap size={16} fill="currentColor" /> Generate {selected.length} piece{selected.length !== 1 ? 's' : ''}</>
            )}
          </button>

          {error && <div className="error-msg">{error}</div>}
        </section>

        {/* Right panel — Outputs */}
        <section className="output-panel">
          {outputs.length === 0 && !loading && (
            <div className="empty-state">
              <div className="empty-icon"><Zap size={28} /></div>
              <p className="empty-title">Ready to repurpose</p>
              <p className="empty-sub">Paste a transcript, select your outputs, and hit Generate. Claude will produce all formats in parallel.</p>
            </div>
          )}

          {loading && (
            <div className="loading-state">
              {selected.map((type, i) => (
                <div key={type} className="skeleton-card" style={{ animationDelay: `${i * 0.15}s` }}>
                  <div className="skeleton-header" />
                  <div className="skeleton-line" style={{ width: '90%' }} />
                  <div className="skeleton-line" style={{ width: '75%' }} />
                  <div className="skeleton-line" style={{ width: '82%' }} />
                  <div className="skeleton-line" style={{ width: '60%' }} />
                </div>
              ))}
            </div>
          )}

          {outputs.map((output, i) => (
            <OutputCard key={output.type} output={output} index={i} />
          ))}

          {outputs.length > 0 && (
            <p className="pipeline-credit">
              Generated with Claude claude-sonnet-4-20250514 · Built by CFunk Creations LLC
            </p>
          )}
        </section>
      </main>
    </div>
  );
}
