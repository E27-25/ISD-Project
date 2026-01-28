import { v4 as uuidv4 } from 'uuid';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Create temp directory for LaTeX compilation
const TEMP_DIR = path.join(__dirname, '../temp');

async function ensureTempDir() {
    try {
        await fs.mkdir(TEMP_DIR, { recursive: true });
    } catch (error) {
        // Directory already exists
    }
}

// Compile LaTeX to PDF using online service (latexonline.cc)
async function compileWithOnlineService(latex) {
    try {
        // Use latex.ytotech.com API (free, no auth required)
        const response = await fetch('https://latex.ytotech.com/builds/sync', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                compiler: 'pdflatex',
                resources: [
                    {
                        main: true,
                        content: latex
                    }
                ]
            }),
        });

        if (response.ok) {
            const pdfBuffer = await response.arrayBuffer();
            const pdfBase64 = Buffer.from(pdfBuffer).toString('base64');
            return {
                success: true,
                pdf: pdfBase64
            };
        } else {
            const errorText = await response.text();
            console.error('LaTeX Online Error:', errorText);
            throw new Error('LaTeX compilation failed');
        }
    } catch (error) {
        console.error('Online LaTeX service error:', error);
        throw error;
    }
}

// Compile LaTeX to PDF using pdflatex (if installed locally)
async function compileWithPdfLatex(latex, jobId) {
    await ensureTempDir();

    const texFile = path.join(TEMP_DIR, `${jobId}.tex`);
    const pdfFile = path.join(TEMP_DIR, `${jobId}.pdf`);

    try {
        // Write LaTeX file
        await fs.writeFile(texFile, latex);

        // Compile with pdflatex (run twice for references)
        await execAsync(`pdflatex -interaction=nonstopmode -output-directory="${TEMP_DIR}" "${texFile}"`, {
            timeout: 30000
        });

        // Read PDF file
        const pdfBuffer = await fs.readFile(pdfFile);
        const pdfBase64 = pdfBuffer.toString('base64');

        // Cleanup
        await cleanupTempFiles(jobId);

        return {
            success: true,
            pdf: pdfBase64
        };
    } catch (error) {
        await cleanupTempFiles(jobId);
        throw error;
    }
}

// Cleanup temporary files
async function cleanupTempFiles(jobId) {
    const extensions = ['.tex', '.pdf', '.aux', '.log', '.out'];
    for (const ext of extensions) {
        try {
            await fs.unlink(path.join(TEMP_DIR, `${jobId}${ext}`));
        } catch {
            // File doesn't exist
        }
    }
}

// Main function to compile LaTeX to PDF
export async function compileLaTeXToPDF(latex) {
    const jobId = uuidv4();

    // Try online service first (more reliable, no local dependency)
    try {
        console.log('Trying online LaTeX compilation service...');
        const result = await compileWithOnlineService(latex);
        console.log('Online compilation successful!');
        return result;
    } catch (onlineError) {
        console.log('Online service failed, trying local pdflatex:', onlineError.message);

        // Fallback to local pdflatex
        try {
            const result = await compileWithPdfLatex(latex, jobId);
            return result;
        } catch (localError) {
            console.log('Local pdflatex also failed:', localError.message);
            return {
                success: false,
                error: `PDF generation failed. Online service: ${onlineError.message}. Local: ${localError.message}`,
                latex: latex
            };
        }
    }
}

// Validate LaTeX syntax (basic check)
export function validateLaTeXSyntax(latex) {
    const errors = [];

    // Check for document class
    if (!latex.includes('\\documentclass')) {
        errors.push('Missing \\documentclass declaration');
    }

    // Check for begin/end document
    if (!latex.includes('\\begin{document}')) {
        errors.push('Missing \\begin{document}');
    }
    if (!latex.includes('\\end{document}')) {
        errors.push('Missing \\end{document}');
    }

    // Check for balanced braces (simple check)
    const openBraces = (latex.match(/\{/g) || []).length;
    const closeBraces = (latex.match(/\}/g) || []).length;
    if (openBraces !== closeBraces) {
        errors.push(`Unbalanced braces: ${openBraces} open, ${closeBraces} close`);
    }

    return {
        valid: errors.length === 0,
        errors
    };
}
