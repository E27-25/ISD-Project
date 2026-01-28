import { useState, useEffect } from 'react';
import './PDFPreview.css';

const FileIcon = () => (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <polyline points="10 9 9 9 8 9" />
    </svg>
);

const DownloadIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
);

const ZoomInIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="11" y1="8" x2="11" y2="14" />
        <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
);

const ZoomOutIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <line x1="8" y1="11" x2="14" y2="11" />
    </svg>
);

function PDFPreview({ pdfData, latex, isLoading, error, onGeneratePDF }) {
    const [zoom, setZoom] = useState(100);

    const handleDownload = () => {
        if (!pdfData) return;

        const byteCharacters = atob(pdfData);
        const byteNumbers = new Array(byteCharacters.length);
        for (let i = 0; i < byteCharacters.length; i++) {
            byteNumbers[i] = byteCharacters.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNumbers);
        const blob = new Blob([byteArray], { type: 'application/pdf' });

        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'cv.pdf';
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleZoomIn = () => setZoom(prev => Math.min(prev + 25, 200));
    const handleZoomOut = () => setZoom(prev => Math.max(prev - 25, 50));

    return (
        <div className="pdf-preview">
            <div className="preview-header">
                <h3>PDF Preview</h3>
                <div className="preview-actions">
                    <div className="zoom-controls">
                        <button
                            className="btn-ghost btn-icon"
                            onClick={handleZoomOut}
                            disabled={zoom <= 50}
                            title="Zoom out"
                        >
                            <ZoomOutIcon />
                        </button>
                        <span className="zoom-level">{zoom}%</span>
                        <button
                            className="btn-ghost btn-icon"
                            onClick={handleZoomIn}
                            disabled={zoom >= 200}
                            title="Zoom in"
                        >
                            <ZoomInIcon />
                        </button>
                    </div>
                    {pdfData && (
                        <button
                            className="btn-secondary btn-icon-text"
                            onClick={handleDownload}
                            title="Download PDF"
                        >
                            <DownloadIcon />
                            <span>Download</span>
                        </button>
                    )}
                </div>
            </div>

            <div className="preview-content">
                {isLoading ? (
                    <div className="preview-loading">
                        <div className="spinner spinner-lg"></div>
                        <p>Generating PDF...</p>
                    </div>
                ) : error ? (
                    <div className="preview-error">
                        <div className="error-content">
                            <FileIcon />
                            <h4>PDF Generation Unavailable</h4>
                            <p>{error}</p>
                            <p className="error-hint">
                                You can still copy the LaTeX code and use an online editor like{' '}
                                <a href="https://www.overleaf.com" target="_blank" rel="noopener noreferrer">
                                    Overleaf
                                </a>
                                {' '}to generate the PDF.
                            </p>
                            {onGeneratePDF && (
                                <button className="btn-primary" onClick={onGeneratePDF}>
                                    Retry
                                </button>
                            )}
                        </div>
                    </div>
                ) : pdfData ? (
                    <div className="pdf-container" style={{ transform: `scale(${zoom / 100})` }}>
                        <iframe
                            src={`data:application/pdf;base64,${pdfData}`}
                            title="CV Preview"
                            className="pdf-iframe"
                        />
                    </div>
                ) : (
                    <div className="preview-empty">
                        <FileIcon />
                        <h4>No PDF Generated</h4>
                        <p>Generate a CV to see the preview here</p>
                        {latex && onGeneratePDF && (
                            <button className="btn-primary" onClick={onGeneratePDF}>
                                Generate PDF
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

export default PDFPreview;
