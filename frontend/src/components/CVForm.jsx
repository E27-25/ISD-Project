import { useState } from 'react';
import './CVForm.css';

const SparkleIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" />
        <path d="M5 19l1 3 1-3M19 19l1 3 1-3M12 19l1 3 1-3" />
    </svg>
);

const examplePlaceholder = `Example: I am a software engineer with 5 years of experience in full-stack web development. I have a Bachelor's degree in Computer Science from MIT (2018). 

Current Role: Senior Developer at Tech Corp (2021-present)
- Led development of microservices architecture
- Mentored team of 5 junior developers
- Reduced deployment time by 60%

Previous: Junior Developer at StartupXYZ (2018-2021)
- Built React-based customer dashboard
- Implemented RESTful APIs with Node.js

Skills: JavaScript, TypeScript, React, Node.js, Python, AWS, Docker, PostgreSQL

Interests: Open source contributor, Tech blogger, Marathon runner`;

function CVForm({ onGenerate, isLoading }) {
    const [description, setDescription] = useState('');
    const charCount = description.length;
    const minChars = 50;
    const isValid = charCount >= minChars;

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isValid && !isLoading) {
            onGenerate(description);
        }
    };

    const handleClear = () => {
        setDescription('');
    };

    return (
        <div className="cv-form-container">
            <div className="cv-form-header">
                <h2>Describe Yourself</h2>
                <p>Tell us about your education, experience, skills, and achievements. Our AI will generate a professional LaTeX CV for you.</p>
            </div>

            <form onSubmit={handleSubmit} className="cv-form">
                <div className="form-group">
                    <label htmlFor="cv-description">Your Background</label>
                    <textarea
                        id="cv-description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder={examplePlaceholder}
                        rows={12}
                        disabled={isLoading}
                    />
                    <div className="form-footer">
                        <span className={`char-count ${isValid ? 'valid' : ''}`}>
                            {charCount} / {minChars} characters {isValid ? '✓' : '(minimum)'}
                        </span>
                        {description && (
                            <button type="button" className="btn-ghost btn-clear" onClick={handleClear}>
                                Clear
                            </button>
                        )}
                    </div>
                </div>

                <div className="form-actions">
                    <button
                        type="submit"
                        className="btn-primary btn-generate"
                        disabled={!isValid || isLoading}
                    >
                        {isLoading ? (
                            <>
                                <span className="spinner"></span>
                                Generating...
                            </>
                        ) : (
                            <>
                                <SparkleIcon />
                                Generate CV
                            </>
                        )}
                    </button>
                </div>

                <div className="form-tips">
                    <h4>💡 Tips for a better CV</h4>
                    <ul>
                        <li>Include specific dates and company names</li>
                        <li>Mention quantifiable achievements (numbers, percentages)</li>
                        <li>List both technical and soft skills</li>
                        <li>Add any certifications or courses</li>
                    </ul>
                </div>
            </form>
        </div>
    );
}

export default CVForm;
