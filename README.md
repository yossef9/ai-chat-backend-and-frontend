# Document Chat AI

A React application that lets users upload documents (PDF, DOCX, TXT) and chat with an AI that answers using only the uploaded documents.

This README focuses on how to fetch the `backend_and_frontend` branch and run the project locally on Windows (PowerShell / cmd.exe / Git Bash) and Unix/macOS.

---

## Table of contents

- [Prerequisites](#prerequisites)
- [Fetch the branch](#fetch-the-branch)
- [Run the backend (FastAPI)](#run-the-backend-fastapi)
  - [Create venv (Unix/macOS)](#create-venv-unixmacos)
  - [Create venv (Windows PowerShell)](#create-venv-windows-powershell)
  - [Install dependencies](#install-dependencies)
  - [Create .env](#create-env)
  - [Run backend](#run-backend)
- [Run the frontend (React + Vite)](#run-the-frontend-react--vite)
- [Quick checklist](#quick-checklist)
- [Troubleshooting](#troubleshooting)
- [Useful commands summary](#useful-commands-summary)

---

## Prerequisites

- Git
- Node.js (v18+ recommended) and npm
- Python 3.10+ (3.11 preferred)
- Optional: WSL (Windows Subsystem for Linux) for easier Python dependency installs on Windows

## Fetch the branch

Open a terminal and run:

```bash
# go to the project directory (adjust path)
cd /path/to/document-chat-ai

# fetch and switch to the branch
git fetch origin
git checkout backend_and_frontend
git pull origin backend_and_frontend
```

## Run the backend (FastAPI)

Path: `backend/ai-docs-chat`

### Create venv (Unix/macOS)

```bash
cd backend/ai-docs-chat
python3 -m venv venv
source venv/bin/activate
```

### Create venv (Windows PowerShell)

```powershell
cd backend/ai-docs-chat
python -m venv venv
.\venv\Scripts\Activate.ps1
```

### Create venv (Windows cmd.exe)

```cmd
cd backend/ai-docs-chat
python -m venv venv
venv\Scripts\activate.bat
```

### Install dependencies
#### ⚠️ Note: Python Version Compatibility

As we have seen before there may be compatablity issues to avoid:

1. Open the `requirements.txt` from your **previous working project**.
2. Select all content (`Ctrl + A`) and copy it (`Ctrl + C`).
3. Open the `requirements.txt` in the **current project**.
4. Replace its content by pasting the copied version (`Ctrl + V`).
5. Save the file and proceed to install dependencies:

```bash
pip install -r requirements.txt

With the venv activated run:

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### Create `.env`

Create a `.env` file in `backend/ai-docs-chat` with the keys the backend needs. Example:

```env
OPENAI_API_KEY=your_openai_api_key
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_ENVIRONMENT=your_pinecone_environment
MONGO_URI=your_mongodb_connection_uri
```

Adjust keys and names based on your environment.

### Run backend

Start the FastAPI server (from `backend/ai-docs-chat`):

```bash
uvicorn src.main:app --reload
```

The backend defaults to `http://localhost:8000`.

## Run the frontend (React + Vite)

From the repository root:

```bash
npm install
npm run dev
```

Vite dev server is usually available at `http://localhost:5173`.

## Quick checklist

- Python venv created and activated in `backend/ai-docs-chat`
- `pip install -r requirements.txt` completed successfully
- `.env` created under `backend/ai-docs-chat` with correct keys
- Backend running: `uvicorn src.main:app --reload`
- From repo root: `npm install` and `npm run dev` completed

## Troubleshooting

- `uvicorn` not found — ensure venv is active and `uvicorn` is in `requirements.txt` or run `pip install uvicorn`.
- Windows binary dependency issues (e.g., `uvloop`) — use WSL or install compatible wheels.
- ESLint errors when running `npm run lint` — lint configuration or environment mismatch; Vite dev server may still run.
- Port conflicts — change the port for uvicorn or Vite (`--port` or Vite config).
- Frontend cannot reach backend — check CORS settings and ensure both servers run on expected ports.

## Useful commands summary

```bash
# Git
git fetch origin
git checkout backend_and_frontend
git pull origin backend_and_frontend

# Frontend
npm install
npm run dev

# Backend (from backend/ai-docs-chat)
python -m venv .venv
.\.venv\Scripts\Activate.ps1   # PowerShell
pip install -r requirements.txt
python -m uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
```

---

If you want, I can also:

- Add a `.env.example` file with the common environment variables.
- Add a PowerShell or batch script that starts both frontend and backend on Windows for development.

Please tell me which you'd like and I will implement it.
# Document Chat AI

A React application that allows users to upload documents and chat with an AI based on the document's content.

## ✨ Features

- 📄 **Upload multiple file types: PDF, DOCX, TXT (max 10MB)**
- 🤖 **Smart chat: AI responds based on document content**

# Document Chat AI — Windows setup

Prerequisites
- Git (https://git-scm.com/)
- Node.js (18+ recommended) and npm (https://nodejs.org/)
- Python 3.11+ (or 3.10 where supported)
- Optional: Windows Subsystem for Linux (WSL) if you prefer a Linux-like environment

Overview
- Frontend: served with Vite (project root)
- Backend: FastAPI app in `backend/ai-docs-chat`

1) Fetch the branch

Open a terminal (PowerShell, cmd.exe, or Git Bash) and run:
 # Run the project locally

This document shows how to run the backend (FastAPI) and frontend (React + Vite) locally. The `backend/ai-docs-chat` folder contains the Python backend; the frontend is at the repository root.

> This README is intended for GitHub (Markdown) and includes both Unix/macOS and Windows instructions.

## 0 — Prerequisites

- Git
- Node.js (18+ recommended) and npm
- Python 3.10+ (3.11 preferred)
- Optional: WSL (Windows Subsystem for Linux) for easier Python dependency installs on Windows

## 1 — Fetch the branch

Open a terminal and run:

```bash
# go to the project directory (adjust path)
cd /path/to/document-chat-ai

# fetch and switch to the branch used for this work
git fetch origin
git checkout backend_and_frontend
git pull origin backend_and_frontend
```

## 2 — Run the backend (FastAPI)

Path: `backend/ai-docs-chat`

### 2.1 Create and activate a Python virtual environment

Unix / macOS

```bash
cd backend/ai-docs-chat
python3 -m venv venv
source venv/bin/activate
```

Windows (PowerShell)

```powershell
cd backend/ai-docs-chat
python -m venv venv
.\venv\Scripts\Activate.ps1
```

Windows (cmd.exe)

```cmd
cd backend/ai-docs-chat
python -m venv venv
venv\Scripts\activate.bat
```

After activation you should see `(venv)` in your prompt.

### 2.2 Replace `requirements.txt` (optional)

If you have a prepared `requirements.txt`, replace the one under `backend/ai-docs-chat/requirements.txt` with your version. You can copy/paste via an editor or overwrite it from the command line.

### 2.3 Install Python dependencies

Make sure venv is active and run:

```bash
pip install -r requirements.txt
```

### 2.4 Create `.env`

Create a `.env` file in `backend/ai-docs-chat` and add values for the environment variables your backend needs. Example:

```env
OPENAI_API_KEY=your_openai_api_key
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_ENVIRONMENT=your_pinecone_environment
MONGO_URI=your_mongodb_connection_uri
```

Adjust the variables to match your deployment and keys.

### 2.5 Run the backend

Start the FastAPI server with Uvicorn from `backend/ai-docs-chat`:

```bash
# from backend/ai-docs-chat
uvicorn src.main:app --reload
```

The server will be available at: `http://localhost:8000` by default.

## 3 — Run the frontend (React + Vite)

Return to the repository root, install node packages, and start the dev server.

```bash
# from repo root
cd ../..        # or `cd` back to the root of the project
npm install
npm run dev
```

Frontend default URL (example):

`http://localhost:5173/Document-Chat-AI/`

## Quick checklist

- Python venv created and activated in `backend/ai-docs-chat`
- `requirements.txt` in backend replaced with your prepared version (if needed)
- `pip install -r requirements.txt` completed successfully
- `.env` created under `backend/ai-docs-chat` with correct keys
- Backend running: `uvicorn src.main:app --reload`
- From repo root: `npm install` and `npm run dev` completed
- Frontend reachable in browser

## Troubleshooting

- `uvicorn` not found — ensure your venv is active and `uvicorn` is listed in `requirements.txt` (or install with `pip install uvicorn`).
- Port conflicts — if `8000` or `5173` are in use, stop the conflicting service or start the server on another port:

```bash
uvicorn src.main:app --reload --port 8001
```

- Environment variables not loaded — confirm the `.env` file is in `backend/ai-docs-chat` and contains valid keys.
- Frontend can't connect to backend — check CORS settings in the FastAPI backend and that both servers are running on expected ports.

## Useful commands summary

```bash
# Git
git fetch origin
git checkout backend_and_frontend
git pull origin backend_and_frontend

# Frontend
npm install
npm run dev

# Backend (from backend/ai-docs-chat)
python -m venv .venv
.\.venv\Scripts\Activate.ps1   # PowerShell
pip install -r requirements.txt
python -m uvicorn src.main:app --host 0.0.0.0 --port 8000 --reload
```

If you'd like, I can also:

- Add a small `.env.example` with common environment variables used by the backend.
- Add a PowerShell script to automate startup of both frontend and backend for Windows.
