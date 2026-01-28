import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config({ path: '../.env' });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Extract skills and experience from CV for job matching
export async function extractCVProfile(latexCV) {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `Analyze this CV and extract key information for job matching.

LATEX CV:
${latexCV}

Extract the following information in JSON format:
{
  "name": "<person's name>",
  "title": "<current or desired job title>",
  "skills": [<list of all technical and soft skills>],
  "experience_years": <estimated years of experience>,
  "industries": [<industries they have experience in>],
  "education_level": "<highest education level>",
  "keywords": [<important keywords for job search>],
  "job_titles_to_search": [<3-5 relevant job titles to search for>]
}

Return ONLY valid JSON.`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        let jsonText = response.text();

        jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
        jsonText = jsonText.trim();

        return JSON.parse(jsonText);
    } catch (error) {
        console.error('Profile Extraction Error:', error);
        return null;
    }
}

// Search for jobs using web search simulation (in production, use actual job APIs)
export async function searchJobs(profile, location = 'Remote') {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

    const prompt = `You are a job search assistant. Based on this candidate profile, generate realistic job listings that would match their skills and experience.

CANDIDATE PROFILE:
- Title: ${profile.title || 'Not specified'}
- Skills: ${profile.skills?.join(', ') || 'Not specified'}
- Experience: ${profile.experience_years || 'Not specified'} years
- Industries: ${profile.industries?.join(', ') || 'Not specified'}
- Location Preference: ${location}

Generate 6 realistic job listings that would be good matches. Include a mix of:
- 2 highly relevant positions (90%+ match)
- 2 good matches (70-89% match)
- 2 stretch opportunities (50-69% match)

OUTPUT FORMAT (JSON):
{
  "jobs": [
    {
      "id": "<unique id>",
      "title": "<job title>",
      "company": "<company name>",
      "location": "<location>",
      "type": "<Full-time|Part-time|Contract|Remote>",
      "salary_range": "<salary range or 'Not disclosed'>",
      "match_score": <percentage 0-100>,
      "description": "<2-3 sentence job description>",
      "requirements": [<3-5 key requirements>],
      "matching_skills": [<skills from profile that match>],
      "missing_skills": [<skills the candidate might need to learn>],
      "apply_url": "<example URL like https://careers.example.com/job123>",
      "posted_date": "<relative date like '2 days ago'>"
    }
  ],
  "search_summary": "<brief summary of the job market for this profile>",
  "career_advice": "<1-2 sentences of career advice based on the search>"
}

Return ONLY valid JSON.`;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        let jsonText = response.text();

        jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
        jsonText = jsonText.trim();

        const searchResults = JSON.parse(jsonText);

        return {
            success: true,
            ...searchResults,
            profile_used: profile,
            message: 'Job search completed successfully'
        };
    } catch (error) {
        console.error('Job Search Error:', error);
        return {
            success: false,
            jobs: [],
            error: error.message,
            message: 'Failed to search for jobs'
        };
    }
}

// Main function to search jobs from CV
export async function searchJobsFromCV(latexCV, location = 'Remote') {
    // First extract profile
    const profile = await extractCVProfile(latexCV);

    if (!profile) {
        return {
            success: false,
            jobs: [],
            message: 'Failed to extract profile from CV'
        };
    }

    // Then search for jobs
    return await searchJobs(profile, location);
}
