import Groq from 'groq-sdk';
import dotenv from 'dotenv';

dotenv.config({ path: '../.env' });

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const MODEL = 'qwen/qwen3-32b';

export async function generateCV(userDescription) {
    const prompt = `You are an expert CV/Resume writer and LaTeX specialist. Your task is to generate a professional, well-formatted LaTeX CV from the user's description.

USER DESCRIPTION:
${userDescription}

INSTRUCTIONS:
1. Create a complete, compilable LaTeX document for a professional CV
2. Use the "article" document class with appropriate packages
3. Include all relevant sections based on the user's description:
   - Personal Information (name, contact, possibly LinkedIn/GitHub)
   - Professional Summary/Objective
   - Education
   - Work Experience
   - Skills (Technical and Soft)
   - Projects (if mentioned)
   - Certifications (if mentioned)
   - Languages (if mentioned)
4. Use professional formatting with proper spacing
5. Make it visually appealing with clean typography
6. Ensure the LaTeX code is syntactically correct and compiles without errors

OUTPUT FORMAT:
Return ONLY the LaTeX code, starting with \\documentclass and ending with \\end{document}.
Do not include any explanations, markdown code blocks, or additional text.

Generate the LaTeX CV now:`;

    try {
        const completion = await groq.chat.completions.create({
            model: MODEL,
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 4096
        });

        let latexCode = completion.choices[0].message.content;

        // Clean up the response - remove markdown code blocks if present
        latexCode = latexCode.replace(/```latex\n?/g, '').replace(/```\n?/g, '');
        latexCode = latexCode.trim();

        // Ensure it starts with documentclass
        if (!latexCode.startsWith('\\documentclass')) {
            const startIndex = latexCode.indexOf('\\documentclass');
            if (startIndex !== -1) {
                latexCode = latexCode.substring(startIndex);
            }
        }

        return {
            success: true,
            latex: latexCode,
            message: 'CV generated successfully'
        };
    } catch (error) {
        console.error('Groq API Error:', error);
        return {
            success: false,
            error: error.message,
            message: 'Failed to generate CV'
        };
    }
}

export async function refineCV(currentLatex, refinementRequest) {
    const prompt = `You are an expert CV/Resume writer and LaTeX specialist. The user wants to refine their existing CV.

CURRENT LATEX CV:
${currentLatex}

USER'S REFINEMENT REQUEST:
${refinementRequest}

INSTRUCTIONS:
1. Modify the LaTeX CV according to the user's request
2. Maintain the overall structure and formatting
3. Ensure the LaTeX code remains syntactically correct
4. Keep all other sections unchanged unless specifically requested

OUTPUT FORMAT:
Return ONLY the complete modified LaTeX code, starting with \\documentclass and ending with \\end{document}.
Do not include any explanations or markdown code blocks.

Generate the refined LaTeX CV:`;

    try {
        const completion = await groq.chat.completions.create({
            model: MODEL,
            messages: [
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.7,
            max_tokens: 4096
        });

        let latexCode = completion.choices[0].message.content;

        latexCode = latexCode.replace(/```latex\n?/g, '').replace(/```\n?/g, '');
        latexCode = latexCode.trim();

        return {
            success: true,
            latex: latexCode,
            message: 'CV refined successfully'
        };
    } catch (error) {
        console.error('Groq API Error:', error);
        return {
            success: false,
            error: error.message,
            message: 'Failed to refine CV'
        };
    }
}
