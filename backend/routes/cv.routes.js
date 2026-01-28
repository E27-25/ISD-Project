import express from 'express';
import { generateCV, refineCV } from '../agents/cvGenerator.agent.js';
import { compileLaTeXToPDF } from '../services/latex.service.js';

const router = express.Router();

// Generate CV from text description
router.post('/generate', async (req, res) => {
    try {
        const { description } = req.body;

        if (!description || description.trim().length < 50) {
            return res.status(400).json({
                success: false,
                error: 'Please provide a detailed description (at least 50 characters)'
            });
        }

        const result = await generateCV(description);
        res.json(result);
    } catch (error) {
        console.error('Generate CV Error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Refine existing CV
router.post('/refine', async (req, res) => {
    try {
        const { latex, refinement } = req.body;

        if (!latex || !refinement) {
            return res.status(400).json({
                success: false,
                error: 'Please provide both the current LaTeX and refinement request'
            });
        }

        const result = await refineCV(latex, refinement);
        res.json(result);
    } catch (error) {
        console.error('Refine CV Error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Generate PDF from LaTeX
router.post('/pdf', async (req, res) => {
    try {
        const { latex } = req.body;

        if (!latex) {
            return res.status(400).json({
                success: false,
                error: 'Please provide LaTeX code'
            });
        }

        const result = await compileLaTeXToPDF(latex);

        if (result.success) {
            // Return PDF as base64
            res.json({
                success: true,
                pdf: result.pdf,
                message: 'PDF generated successfully'
            });
        } else {
            res.status(400).json(result);
        }
    } catch (error) {
        console.error('PDF Generation Error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

export default router;
