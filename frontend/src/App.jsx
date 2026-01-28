import { useState } from 'react';
import Header from './components/Header';
import CVForm from './components/CVForm';
import LaTeXEditor from './components/LaTeXEditor';
import PDFPreview from './components/PDFPreview';
import ValidationPanel from './components/ValidationPanel';
import JobSearch from './components/JobSearch';
import { cvAPI, validationAPI, jobsAPI } from './services/api';
import './App.css';

function App() {
  // State
  const [activeTab, setActiveTab] = useState('generator');
  const [description, setDescription] = useState('');
  const [latex, setLatex] = useState('');
  const [pdfData, setPdfData] = useState(null);
  const [pdfError, setPdfError] = useState(null);
  const [validation, setValidation] = useState(null);
  const [jobResults, setJobResults] = useState(null);

  // Loading states
  const [isGenerating, setIsGenerating] = useState(false);
  const [isRefining, setIsRefining] = useState(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [isSearchingJobs, setIsSearchingJobs] = useState(false);

  // Generate CV from description
  const handleGenerate = async (desc) => {
    setIsGenerating(true);
    setDescription(desc);
    setPdfData(null);
    setPdfError(null);
    setValidation(null);

    try {
      const result = await cvAPI.generate(desc);
      if (result.success) {
        setLatex(result.latex);
        setActiveTab('editor');
        // Auto-generate PDF
        handleGeneratePDF(result.latex);
      } else {
        alert(result.error || 'Failed to generate CV');
      }
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setIsGenerating(false);
    }
  };

  // Refine existing CV
  const handleRefine = async (refinement) => {
    if (!latex) return;

    setIsRefining(true);
    try {
      const result = await cvAPI.refine(latex, refinement);
      if (result.success) {
        setLatex(result.latex);
        // Re-generate PDF
        handleGeneratePDF(result.latex);
      } else {
        alert(result.error || 'Failed to refine CV');
      }
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setIsRefining(false);
    }
  };

  // Generate PDF from LaTeX
  const handleGeneratePDF = async (texContent = latex) => {
    if (!texContent) return;

    setIsGeneratingPDF(true);
    setPdfError(null);

    try {
      const result = await cvAPI.generatePDF(texContent);
      if (result.success) {
        setPdfData(result.pdf);
      } else {
        setPdfError(result.error || 'PDF generation unavailable');
      }
    } catch (error) {
      setPdfError(error.message);
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // Validate CV
  const handleValidate = async () => {
    if (!latex) return;

    setIsValidating(true);
    try {
      const result = await validationAPI.validate(latex, description);
      if (result.success) {
        setValidation(result.validation);
      } else {
        alert(result.error || 'Failed to validate CV');
      }
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setIsValidating(false);
    }
  };

  // Search for jobs
  const handleJobSearch = async (location) => {
    if (!latex) {
      alert('Please generate a CV first');
      return;
    }

    setIsSearchingJobs(true);
    try {
      const result = await jobsAPI.search(latex, location);
      if (result.success) {
        setJobResults(result);
      } else {
        alert(result.error || 'Failed to search jobs');
      }
    } catch (error) {
      alert('Error: ' + error.message);
    } finally {
      setIsSearchingJobs(false);
    }
  };

  const tabs = [
    { id: 'generator', label: 'Generator', icon: '✨' },
    { id: 'editor', label: 'Editor', icon: '📝', disabled: !latex },
    { id: 'preview', label: 'Preview', icon: '📄', disabled: !latex },
    { id: 'validation', label: 'Validate', icon: '✅', disabled: !latex },
    { id: 'jobs', label: 'Jobs', icon: '💼', disabled: !latex },
  ];

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="container">
          {/* Tab Navigation */}
          <nav className="tab-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
                disabled={tab.disabled}
              >
                <span className="tab-icon">{tab.icon}</span>
                <span className="tab-label">{tab.label}</span>
              </button>
            ))}
          </nav>

          {/* Tab Content */}
          <div className="tab-content">
            {activeTab === 'generator' && (
              <div className="panel panel-single">
                <CVForm
                  onGenerate={handleGenerate}
                  isLoading={isGenerating}
                />
              </div>
            )}

            {activeTab === 'editor' && latex && (
              <div className="panel-split">
                <div className="panel panel-left">
                  <LaTeXEditor
                    latex={latex}
                    onChange={setLatex}
                    onRefine={handleRefine}
                    isRefining={isRefining}
                  />
                </div>
                <div className="panel panel-right">
                  <PDFPreview
                    pdfData={pdfData}
                    latex={latex}
                    isLoading={isGeneratingPDF}
                    error={pdfError}
                    onGeneratePDF={() => handleGeneratePDF(latex)}
                  />
                </div>
              </div>
            )}

            {activeTab === 'preview' && latex && (
              <div className="panel panel-single panel-preview">
                <PDFPreview
                  pdfData={pdfData}
                  latex={latex}
                  isLoading={isGeneratingPDF}
                  error={pdfError}
                  onGeneratePDF={() => handleGeneratePDF(latex)}
                />
              </div>
            )}

            {activeTab === 'validation' && latex && (
              <div className="panel-split">
                <div className="panel panel-left">
                  <ValidationPanel
                    validation={validation}
                    isLoading={isValidating}
                    onValidate={handleValidate}
                  />
                </div>
                <div className="panel panel-right">
                  <PDFPreview
                    pdfData={pdfData}
                    latex={latex}
                    isLoading={isGeneratingPDF}
                    error={pdfError}
                    onGeneratePDF={() => handleGeneratePDF(latex)}
                  />
                </div>
              </div>
            )}

            {activeTab === 'jobs' && latex && (
              <div className="panel panel-single">
                <JobSearch
                  searchResults={jobResults}
                  isLoading={isSearchingJobs}
                  onSearch={handleJobSearch}
                />
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p>CV Generator • Powered by Gemini AI</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
