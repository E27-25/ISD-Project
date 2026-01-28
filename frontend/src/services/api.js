const API_BASE_URL = 'http://localhost:3001/api';

// Generic fetch wrapper with error handling
async function fetchAPI(endpoint, options = {}) {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'API request failed');
    }

    return data;
}

// CV Generation APIs
export const cvAPI = {
    // Generate CV from text description
    generate: async (description) => {
        return fetchAPI('/cv/generate', {
            method: 'POST',
            body: JSON.stringify({ description }),
        });
    },

    // Refine existing CV
    refine: async (latex, refinement) => {
        return fetchAPI('/cv/refine', {
            method: 'POST',
            body: JSON.stringify({ latex, refinement }),
        });
    },

    // Generate PDF from LaTeX
    generatePDF: async (latex) => {
        return fetchAPI('/cv/pdf', {
            method: 'POST',
            body: JSON.stringify({ latex }),
        });
    },
};

// CV Validation APIs
export const validationAPI = {
    // Validate CV against description
    validate: async (latex, description) => {
        return fetchAPI('/validation/validate', {
            method: 'POST',
            body: JSON.stringify({ latex, description }),
        });
    },

    // Get improvement suggestions
    suggest: async (latex, targetRole = null) => {
        return fetchAPI('/validation/suggest', {
            method: 'POST',
            body: JSON.stringify({ latex, targetRole }),
        });
    },
};

// Job Search APIs
export const jobsAPI = {
    // Search for matching jobs
    search: async (latex, location = 'Remote') => {
        return fetchAPI('/jobs/search', {
            method: 'POST',
            body: JSON.stringify({ latex, location }),
        });
    },

    // Extract profile from CV
    extractProfile: async (latex) => {
        return fetchAPI('/jobs/profile', {
            method: 'POST',
            body: JSON.stringify({ latex }),
        });
    },
};

// Health check
export const healthCheck = async () => {
    return fetchAPI('/health');
};
