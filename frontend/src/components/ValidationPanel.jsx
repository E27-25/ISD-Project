import './ValidationPanel.css';

const CheckCircleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
);

const AlertCircleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
);

const LightbulbIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 18h6" />
        <path d="M10 22h4" />
        <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14" />
    </svg>
);

function ScoreRing({ score, label, size = 'md' }) {
    const radius = size === 'lg' ? 45 : 30;
    const stroke = size === 'lg' ? 8 : 5;
    const normalizedRadius = radius - stroke / 2;
    const circumference = normalizedRadius * 2 * Math.PI;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    const getColor = (score) => {
        if (score >= 80) return 'var(--color-success)';
        if (score >= 60) return 'var(--color-warning)';
        return 'var(--color-error)';
    };

    return (
        <div className={`score-ring score-ring-${size}`}>
            <svg width={radius * 2} height={radius * 2}>
                <circle
                    stroke="var(--color-border)"
                    fill="transparent"
                    strokeWidth={stroke}
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                />
                <circle
                    stroke={getColor(score)}
                    fill="transparent"
                    strokeWidth={stroke}
                    strokeLinecap="round"
                    strokeDasharray={circumference + ' ' + circumference}
                    strokeDashoffset={strokeDashoffset}
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                />
            </svg>
            <div className="score-value">
                <span className="score-number">{score}</span>
                {label && <span className="score-label">{label}</span>}
            </div>
        </div>
    );
}

function ValidationPanel({ validation, isLoading, onValidate }) {
    if (isLoading) {
        return (
            <div className="validation-panel">
                <div className="validation-loading">
                    <div className="spinner"></div>
                    <p>Analyzing your CV...</p>
                </div>
            </div>
        );
    }

    if (!validation) {
        return (
            <div className="validation-panel">
                <div className="validation-empty">
                    <CheckCircleIcon />
                    <h4>CV Validation</h4>
                    <p>Click the button below to analyze your CV and get improvement suggestions</p>
                    {onValidate && (
                        <button className="btn-primary" onClick={onValidate}>
                            Validate CV
                        </button>
                    )}
                </div>
            </div>
        );
    }

    const { overallScore, completenessScore, qualityScore, atsScore, strengths, weaknesses, suggestions, summary } = validation;

    return (
        <div className="validation-panel">
            <div className="validation-header">
                <h3>CV Analysis</h3>
                {onValidate && (
                    <button className="btn-ghost btn-sm" onClick={onValidate}>
                        Re-analyze
                    </button>
                )}
            </div>

            <div className="scores-grid">
                <div className="score-card main-score">
                    <ScoreRing score={overallScore || 0} size="lg" />
                    <span>Overall Score</span>
                </div>
                <div className="secondary-scores">
                    <div className="score-card">
                        <ScoreRing score={completenessScore || 0} label="%" />
                        <span>Completeness</span>
                    </div>
                    <div className="score-card">
                        <ScoreRing score={qualityScore || 0} label="%" />
                        <span>Quality</span>
                    </div>
                    <div className="score-card">
                        <ScoreRing score={atsScore || 0} label="%" />
                        <span>ATS Ready</span>
                    </div>
                </div>
            </div>

            {summary && (
                <div className="validation-summary">
                    <p>{summary}</p>
                </div>
            )}

            {strengths && strengths.length > 0 && (
                <div className="validation-section strengths">
                    <h4><CheckCircleIcon /> Strengths</h4>
                    <ul>
                        {strengths.slice(0, 4).map((strength, i) => (
                            <li key={i}>{strength}</li>
                        ))}
                    </ul>
                </div>
            )}

            {weaknesses && weaknesses.length > 0 && (
                <div className="validation-section weaknesses">
                    <h4><AlertCircleIcon /> Areas to Improve</h4>
                    <ul>
                        {weaknesses.slice(0, 4).map((weakness, i) => (
                            <li key={i}>{weakness}</li>
                        ))}
                    </ul>
                </div>
            )}

            {suggestions && suggestions.length > 0 && (
                <div className="validation-section suggestions">
                    <h4><LightbulbIcon /> Suggestions</h4>
                    <div className="suggestions-list">
                        {suggestions.slice(0, 5).map((suggestion, i) => (
                            <div key={i} className="suggestion-item">
                                <div className="suggestion-header">
                                    <span className={`badge badge-${suggestion.priority?.toLowerCase() || 'medium'}`}>
                                        {suggestion.priority || 'Medium'}
                                    </span>
                                    <span className="suggestion-category">{suggestion.category}</span>
                                </div>
                                <p className="suggestion-text">{suggestion.suggestion}</p>
                                {suggestion.reason && (
                                    <p className="suggestion-reason">{suggestion.reason}</p>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default ValidationPanel;
