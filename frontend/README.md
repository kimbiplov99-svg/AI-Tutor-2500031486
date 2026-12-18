# AI Tutor Frontend (React + Vite)

Frontend dashboard for the **AI Tutor PBL Project**, designed around the FastAPI backend (`backend/main.py`), Gemini demo (`backend/LLMDemo.py`), Tokenization Labs (`backend/tokenization/`), and Transformer Demos (`backend/transformerdemo/`).

## Features
- **Overview & FastAPI Explorer**: Live connection check and interactive tester for `/`, `/demo`, `/askquestion`, `/student`, and `/students`.
- **AI Tutor Q&A**: Interactive Q&A panel backed by `/askquestion` and GenAI course topics.
- **Students Directory**: Searchable and filterable table of DSA students from `/students`.
- **Tokenization Lab**: Word & character-level tokenization (`demo1`, `demo2`) plus token & adjacent pair frequency counters (`demo13`, `demo16`).
- **Token Budget & API Cost Calculator**: Interactive cost estimation matching `demo17.py`.
- **Transformer Pipeline**: Overview of GPT-2 embeddings, self-attention, and text generation (`demo18`–`demo27`).

## Run Locally

1. Start the backend server (optional for preview, required for live API data):
   ```powershell
   cd C:\Users\kumar\OneDrive\GenAI\AI-Tutor
   .\venv\Scripts\python.exe backend\main.py
   ```
2. Start the frontend dev server:
   ```powershell
   cd C:\Users\kumar\OneDrive\GenAI\AI-Tutor\frontend
   npm install
   npm run dev
   ```
