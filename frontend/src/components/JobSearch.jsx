import { useState } from 'react';
import './JobSearch.css';

const SearchIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
);

const BriefcaseIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
);

const MapPinIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
    </svg>
);

const ExternalLinkIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
        <polyline points="15 3 21 3 21 9" />
        <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
);

function JobCard({ job }) {
    const getMatchColor = (score) => {
        if (score >= 80) return 'success';
        if (score >= 60) return 'warning';
        return 'info';
    };

    return (
        <div className="job-card">
            <div className="job-header">
                <div className="job-title-section">
                    <h4>{job.title}</h4>
                    <span className="job-company">{job.company}</span>
                </div>
                <span className={`badge badge-${getMatchColor(job.match_score)}`}>
                    {job.match_score}% Match
                </span>
            </div>

            <div className="job-meta">
                <span className="job-location">
                    <MapPinIcon />
                    {job.location}
                </span>
                <span className="job-type">{job.type}</span>
                {job.salary_range && job.salary_range !== 'Not disclosed' && (
                    <span className="job-salary">{job.salary_range}</span>
                )}
            </div>

            <p className="job-description">{job.description}</p>

            {job.matching_skills && job.matching_skills.length > 0 && (
                <div className="job-skills">
                    <span className="skills-label">Your matching skills:</span>
                    <div className="skills-tags">
                        {job.matching_skills.slice(0, 5).map((skill, i) => (
                            <span key={i} className="skill-tag match">{skill}</span>
                        ))}
                    </div>
                </div>
            )}

            {job.missing_skills && job.missing_skills.length > 0 && (
                <div className="job-skills">
                    <span className="skills-label">Skills to learn:</span>
                    <div className="skills-tags">
                        {job.missing_skills.slice(0, 3).map((skill, i) => (
                            <span key={i} className="skill-tag missing">{skill}</span>
                        ))}
                    </div>
                </div>
            )}

            <div className="job-footer">
                <span className="job-posted">{job.posted_date}</span>
                <a
                    href={job.apply_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary btn-apply"
                >
                    Apply <ExternalLinkIcon />
                </a>
            </div>
        </div>
    );
}

function JobSearch({ searchResults, isLoading, onSearch }) {
    const [location, setLocation] = useState('Remote');

    const handleSearch = (e) => {
        e.preventDefault();
        onSearch(location);
    };

    return (
        <div className="job-search">
            <div className="job-search-header">
                <h3><BriefcaseIcon /> Find Matching Jobs</h3>
                <p>Discover jobs that match your CV and skills</p>
            </div>

            <form className="search-form" onSubmit={handleSearch}>
                <div className="search-input-group">
                    <MapPinIcon />
                    <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Location (e.g., Remote, New York, London)"
                    />
                </div>
                <button
                    type="submit"
                    className="btn-primary"
                    disabled={isLoading}
                >
                    {isLoading ? (
                        <>
                            <span className="spinner"></span>
                            Searching...
                        </>
                    ) : (
                        <>
                            <SearchIcon />
                            Find Jobs
                        </>
                    )}
                </button>
            </form>

            {searchResults && (
                <div className="search-results">
                    {searchResults.search_summary && (
                        <div className="search-summary">
                            <p>{searchResults.search_summary}</p>
                            {searchResults.career_advice && (
                                <p className="career-advice">💡 {searchResults.career_advice}</p>
                            )}
                        </div>
                    )}

                    {searchResults.jobs && searchResults.jobs.length > 0 ? (
                        <div className="jobs-grid">
                            {searchResults.jobs.map((job) => (
                                <JobCard key={job.id} job={job} />
                            ))}
                        </div>
                    ) : (
                        <div className="no-jobs">
                            <BriefcaseIcon />
                            <p>No matching jobs found. Try adjusting your search.</p>
                        </div>
                    )}
                </div>
            )}

            {!searchResults && !isLoading && (
                <div className="search-empty">
                    <SearchIcon />
                    <h4>Search for Jobs</h4>
                    <p>Click "Find Jobs" to discover opportunities matching your CV</p>
                </div>
            )}
        </div>
    );
}

export default JobSearch;
