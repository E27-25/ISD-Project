import Groq from 'groq-sdk';
import dotenv from 'dotenv';

dotenv.config({ path: '../.env' });

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const MODEL = 'qwen/qwen3-32b';

export async function validateCV(latexCV, originalDescription) {
    const prompt = `You are an expert CV reviewer and career consultant. Analyze the following CV and provide detailed feedback.

ORIGINAL USER DESCRIPTION:
${originalDescription}

GENERATED LATEX CV:
${latexCV}

ANALYSIS TASKS:
1. **Completeness Check**: Does the CV include all information from the original description?
2. **Missing Information**: What important details might be missing that the user should add?
3. **Content Quality**: Is the content well-written, professional, and impactful?
4. **Structure & Format**: Is the CV well-organized and easy to read?
5. **ATS Compatibility**: Will this CV pass Applicant Tracking Systems?
6. **Improvement Suggestions**: Provide specific, actionable suggestions

OUTPUT FORMAT (JSON):
{
  "overallScore": <number 1-100>,
  "completenessScore": <number 1-100>,
  "qualityScore": <number 1-100>,
  "atsScore": <number 1-100>,
  "matchesDescription": <boolean>,
  "missingFromDescription": [<list of items from description not in CV>],
  "strengths": [<list of CV strengths>],
  "weaknesses": [<list of CV weaknesses>],
  "suggestions": [
    {
      "category": "<Education|Experience|Skills|Format|Content|Other>",
      "priority": "<High|Medium|Low>",
      "suggestion": "<specific actionable suggestion>",
      "reason": "<why this improvement matters>"
    }
  ],
  "summary": "<2-3 sentence overall assessment>"
}

Return ONLY valid JSON, no markdown code blocks or additional text.`;

    try {
        const completion = await groq.chat.completions.create({
            model: MODEL,
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.5,
            max_tokens: 2048
        });

        let jsonText = completion.choices[0].message.content;

        // Clean up response
        jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
        jsonText = jsonText.trim();

        const validation = JSON.parse(jsonText);

        return {
            success: true,
            validation,
            message: 'CV validated successfully'
        };
    } catch (error) {
        console.error('Validation Error:', error);
        return {
            success: false,
            error: error.message,
            message: 'Failed to validate CV',
            validation: {
                overallScore: 0,
                summary: 'Unable to validate CV at this time.',
                suggestions: []
            }
        };
    }
}

export async function suggestImprovements(latexCV, targetRole = null) {
    const roleContext = targetRole
        ? `The user is targeting the role: ${targetRole}`
        : 'Provide general career improvement suggestions';

    const prompt = `You are a career consultant specializing in CV optimization. 

CURRENT CV (LaTeX):
${latexCV}

CONTEXT:
${roleContext}

Provide specific suggestions to make this CV more impactful and competitive.

OUTPUT FORMAT (JSON):
{
  "roleAlignment": "<how well the CV aligns with target role, if specified>",
  "keywordsToAdd": [<industry/role specific keywords to include>],
  "quantifiableAchievements": [<suggestions for adding metrics/numbers>],
  "actionVerbs": [<stronger action verbs to use>],
  "formattingTips": [<layout/design improvements>],
  "contentEnhancements": [
    {
      "section": "<section name>",
      "current": "<current content issue>",
      "suggested": "<improved version or approach>"
    }
  ]
}

Return ONLY valid JSON.`;

    try {
        const completion = await groq.chat.completions.create({
            model: MODEL,
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.5,
            max_tokens: 2048
        });

        let jsonText = completion.choices[0].message.content;

        jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
        jsonText = jsonText.trim();

        const suggestions = JSON.parse(jsonText);

        return {
            success: true,
            suggestions,
            message: 'Suggestions generated successfully'
        };
    } catch (error) {
        console.error('Suggestions Error:', error);
        return {
            success: false,
            error: error.message,
            message: 'Failed to generate suggestions'
        };
    }
}
