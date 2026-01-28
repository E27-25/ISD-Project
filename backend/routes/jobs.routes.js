import express from 'express';
import { searchJobsFromCV, extractCVProfile } from '../agents/jobSearch.agent.js';

const router = express.Router();

// Search jobs based on CV
router.post('/search', async (req, res) => {
    try {
        const { latex, location } = req.body;

        if (!latex) {
            return res.status(400).json({
                success: false,
                error: 'Please provide LaTeX CV to search for matching jobs'
            });
        }

        const result = await searchJobsFromCV(latex, location || 'Remote');
        res.json(result);
    } catch (error) {
        console.error('Job Search Error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Extract profile from CV
router.post('/profile', async (req, res) => {
    try {
        const { latex } = req.body;

        if (!latex) {
            return res.status(400).json({
                success: false,
                error: 'Please provide LaTeX CV'
            });
        }

        const profile = await extractCVProfile(latex);

        if (profile) {
            res.json({
                success: true,
                profile,
                message: 'Profile extracted successfully'
            });
        } else {
            res.status(400).json({
                success: false,
                error: 'Failed to extract profile from CV'
            });
        }
    } catch (error) {
        console.error('Profile Extraction Error:', error);
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

export default router;
