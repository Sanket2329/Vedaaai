# VedaAI Assessment: AI Assessment Extraction & Answer Mapping

This repository contains the full implementation for the VedaAI hiring assignment. The application allows a teacher to upload a question paper and a student's handwritten answer sheet, automatically extracts the questions and answers, and maps them together using AI.

## Live URL
[Insert your deployed URL here (e.g., https://vedaai-assessment.vercel.app)]

## GitHub Repository
[https://github.com/Sanket2329/Vedaaai]

---

## Tech Stack
- **Frontend**: Next.js (App Router), React, Tailwind CSS, Lucide Icons
- **Backend**: FastAPI (Python), Uvicorn, SQLAlchemy, PostgreSQL (Supabase)
- **AI/LLM API**: Google Gemini (gemini-3.5-flash-lite)

## Approach & Implementation

### 1. Question Extraction
When a user uploads a question paper (PDF or Image), the file is sent to the backend and processed using Google's `gemini-3.5-flash-lite` multimodal model. We use a structured JSON schema in the prompt to force the AI to return questions sequentially. The prompt explicitly instructs the model to treat sub-parts (e.g., 11(a) and 11(b)) as distinct questions and to preserve original numbering.

### 2. Answer Extraction and Mapping
The answer sheet is processed similarly. We send the image of the answer sheet along with the list of extracted questions to Gemini. The model is instructed to:
- Identify the handwritten answer corresponding to each question.
- Extract the text of the answer.
- Provide a bounding box `[ymin, xmin, ymax, xmax]` representing the exact region on the page where the answer is located.
- Identify if a question was unanswered, or if an answer exists that doesn't match any question.

### 3. Grading & Evaluation (Bonus Scope)
As part of the extraction process, the LLM is also prompted to evaluate the student's answer against the context of the question. It assigns a status (Correct, Partial, Incorrect, Not Attempted), provides a score, and generates a brief, constructive feedback snippet for the student.

### 4. UI / UX Design
The frontend was meticulously built to match the provided Figma designs. 
- **Upload Flow**: A drag-and-drop interface with progress states.
- **Results Workspace**: A dual-pane view. The left pane acts as a sidebar containing the extracted questions and grades. The right pane is an interactive viewer showing the uploaded answer sheet.
- **Interactive Highlighting**: Clicking on a question in the left pane automatically draws a bounding box over the corresponding handwritten answer on the canvas in the right pane.
- **App Shell**: The application features a fully responsive sidebar navigation with mock dashboards for Home, Classroom, Assignments, Library, and Exams to simulate a complete product experience.

## Important Assumptions & Limitations
- **Database Storage**: We migrated from an in-memory dictionary to a persistent PostgreSQL database using SQLAlchemy. By default, it falls back to a local SQLite database (`vedaai.db`) for easy local development, but switches to PostgreSQL when a `DATABASE_URL` is provided.
- **File Storage**: Uploaded files are temporarily saved to a local `uploads/` directory to serve them back to the frontend viewer. In a production environment, this would be replaced with AWS S3 or Google Cloud Storage.
- **Bounding Box Accuracy**: The highlighting heavily relies on the bounding boxes returned by the multimodal LLM (Gemini). While generally accurate, complex multi-column layouts or highly erratic handwriting might result in slightly misaligned highlights.
- **Single Page Mapping**: The current UI highlighting implementation handles single-page image mapping well. Multi-page PDF answer sheets are converted to images on the backend, and the LLM returns the page index along with the bounding box for rendering.

## How to Run Locally

### Prerequisites
- Node.js (v18+)
- Python (3.11+)
- A Gemini API Key

### Backend Setup
1. `cd backend`
2. `python -m venv .venv`
3. `source .venv/bin/activate`
4. `pip install -r requirements.txt`
5. Create a `.env` file and add:
   ```env
   GEMINI_API_KEY=your_api_key_here
   # DATABASE_URL=postgresql://postgres:password@host:5432/postgres (Optional for local, uses SQLite if omitted)
   ```
6. `uvicorn app.main:app` (Runs on port 8000)

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. Create a `.env.local` file (optional for local):
   ```env
   NEXT_PUBLIC_BACKEND_URL=http://localhost:8000
   ```
4. `npm run dev` (Runs on port 3000)

## Production Deployment

### Backend (e.g., Render, Heroku)
Set the following environment variables in your hosting provider:
- `GEMINI_API_KEY`: Your Google Gemini API Key
- `DATABASE_URL`: Your production PostgreSQL connection string (e.g., Supabase)
- `FRONTEND_URL`: The live URL of your deployed frontend (e.g., `https://vedaai.vercel.app`) to strictly configure CORS.

### Frontend (e.g., Vercel)
Set the following environment variable:
- `NEXT_PUBLIC_BACKEND_URL`: The live URL of your deployed backend (e.g., `https://vedaai-api.onrender.com`).
