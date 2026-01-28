import { useState, useRef } from 'react';
import './LaTeXEditor.css';

const CopyIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
);

const CheckIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="20 6 9 17 4 12" />
    </svg>
);

const DownloadIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
);

const RefreshIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M23 4v6h-6" />
        <path d="M1 20v-6h6" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
    </svg>
);

function LaTeXEditor({ latex, onChange, onRefine, isRefining }) {
    const [copied, setCopied] = useState(false);
    const [refinement, setRefinement] = useState('');
    const [showRefineInput, setShowRefineInput] = useState(false);
    const textareaRef = useRef(null);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(latex);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy:', err);
        }
    };

    const handleDownload = () => {
        const blob = new Blob([latex], { type: 'text/x-tex' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'cv.tex';
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleRefineSubmit = (e) => {
        e.preventDefault();
        if (refinement.trim()) {
            onRefine(refinement);
            setRefinement('');
            setShowRefineInput(false);
        }
    };

    const lineNumbers = latex.split('\n').map((_, i) => i + 1);

    return (
        <div className="latex-editor">
            <div className="editor-header">
                <h3>LaTeX Code</h3>
                <div className="editor-actions">
                    <button
                        className="btn-secondary btn-icon-text"
                        onClick={() => setShowRefineInput(!showRefineInput)}
                        title="Refine CV"
                    >
                        <RefreshIcon />
                        <span>Refine</span>
                    </button>
                    <button
                        className="btn-secondary btn-icon-text"
                        onClick={handleDownload}
                        title="Download .tex file"
                    >
                        <DownloadIcon />
                        <span>Download</span>
                    </button>
                    <button
                        className={`btn-secondary btn-icon-text ${copied ? 'copied' : ''}`}
                        onClick={handleCopy}
                        title="Copy to clipboard"
                    >
                        {copied ? <CheckIcon /> : <CopyIcon />}
                        <span>{copied ? 'Copied!' : 'Copy'}</span>
                    </button>
                </div>
            </div>

            {showRefineInput && (
                <form className="refine-form" onSubmit={handleRefineSubmit}>
                    <input
                        type="text"
                        value={refinement}
                        onChange={(e) => setRefinement(e.target.value)}
                        placeholder="What would you like to change? (e.g., 'Add more skills', 'Make it more concise')"
                        disabled={isRefining}
                    />
                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={!refinement.trim() || isRefining}
                    >
                        {isRefining ? 'Refining...' : 'Apply'}
                    </button>
                </form>
            )}

            <div className="editor-content">
                <div className="line-numbers">
                    {lineNumbers.map(num => (
                        <span key={num}>{num}</span>
                    ))}
                </div>
                <textarea
                    ref={textareaRef}
                    value={latex}
                    onChange={(e) => onChange(e.target.value)}
                    spellCheck={false}
                    className="code-textarea"
                />
            </div>
        </div>
    );
}

export default LaTeXEditor;
