import express from 'express';
import { validateCV, suggestImprovements } from '../agents/cvValidator.agent.js';

const router = express.Router();

// Validate CV against original description
router.post('/validate', async (req, res) => {
    try {
        const { latex, description } = req.body;

        if (!latex) {
            return res.status(400).json({
                success: false,
                error: 'Please provide LaTeX code to validate'
            });
        }

        const result = await validateCV(latex, description || 'No original description provided');
        res.json(result);
    } catch (error) {
        console.error('Validation Error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Get improvement suggestions
router.post('/suggest', async (req, res) => {
    try {
        const { latex, targetRole } = req.body;

        if (!latex) {
            return res.status(400).json({
                success: false,
                error: 'Please provide LaTeX code'
            });
        }

        const result = await suggestImprovements(latex, targetRole);
        res.json(result);
    } catch (error) {
        console.error('Suggestions Error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

export default router;
