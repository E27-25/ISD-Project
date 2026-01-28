# Agentic AI CV Generator Pipeline

A modern web application that uses Groq AI (qwen/qwen3-32b) to generate professional LaTeX CVs from text descriptions.

## Features

- 🤖 **AI-Powered CV Generation** - Transform text descriptions into professional LaTeX CVs
- ✅ **CV Validation Agent** - AI reviews and suggests improvements
- 💼 **Job Matching** - Find relevant jobs based on your CV
- 📄 **Live PDF Preview** - See your CV as a PDF in real-time
- ✏️ **LaTeX Editor** - Edit and copy LaTeX code
- 🎨 **Beautiful UI** - Modern glassmorphism design with dark/light themes

## Prerequisites

- Node.js 18+
- Groq API key (get one at https://console.groq.com/keys)
- LaTeX installation (optional, for local PDF generation)

## Quick Start

1. **Install dependencies:**
   ```bash
   npm run install:all
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.example .env
   # Edit .env and add your GROQ_API_KEY
   ```

3. **Start development servers:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3001

## Project Structure

```
├── backend/          # Express.js API server
│   ├── agents/       # AI agents (CV generator, validator, job search)
│   ├── routes/       # API endpoints
│   └── services/     # Business logic
├── frontend/         # React + Vite app
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── contexts/    # Theme context
│   │   └── services/    # API calls
└── package.json      # Root monorepo config
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/cv/generate` | Generate LaTeX CV from text |
| POST | `/api/cv/validate` | Validate and suggest improvements |
| POST | `/api/cv/pdf` | Convert LaTeX to PDF |
| POST | `/api/jobs/search` | Find matching jobs |

## License

MIT
