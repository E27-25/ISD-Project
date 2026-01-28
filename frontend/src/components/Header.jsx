import { useTheme } from '../contexts/ThemeContext';
import './Header.css';

// Icons as SVG components
const SunIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5" />
        <line x1="12" y1="1" x2="12" y2="3" />
        <line x1="12" y1="21" x2="12" y2="23" />
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
        <line x1="1" y1="12" x2="3" y2="12" />
        <line x1="21" y1="12" x2="23" y2="12" />
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
);

const MoonIcon = () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
);

const LogoIcon = () => (
    <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <defs>
            <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
        </defs>
        <rect width="32" height="32" rx="8" fill="url(#logoGradient)" />
        <path d="M9 8h14M9 13h10M9 18h12M9 23h8" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
);

function Header() {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="header">
            <div className="header-container">
                <div className="header-brand">
                    <LogoIcon />
                    <div className="header-title">
                        <h1>CV Generator</h1>
                        <span className="header-subtitle">AI-Powered Resume Builder</span>
                    </div>
                </div>



                <div className="header-actions">
                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
                    >
                        <span className="theme-icon">
                            {theme === 'light' ? <MoonIcon /> : <SunIcon />}
                        </span>
                        <span className="theme-label">
                            {theme === 'light' ? 'Dark' : 'Light'}
                        </span>
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;
