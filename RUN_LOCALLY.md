1. Run the backend

Path: backend/ai-docs-chat

1.1 Create and activate a Python virtual environment

Unix / macOS

cd backend/ai-docs-chat
python3 -m venv venv
source venv/bin/activate


Windows (PowerShell)

cd backend/ai-docs-chat
python -m venv venv
.\venv\Scripts\Activate.ps1


Windows (cmd.exe)

cd backend\ai-docs-chat
python -m venv venv
venv\Scripts\activate.bat


After activation you should see (venv) in your prompt.

1.2 Replace requirements.txt

Copy the contents of your previously created requirements.txt (the one you already prepared) and replace the requirements.txt file located at backend/ai-docs-chat/requirements.txt with those contents.

Tip: you can open both files in a text editor and paste the full contents, or use command-line tools to overwrite the file.

1.3 Install Python dependencies
# Make sure you're in backend/ai-docs-chat and venv is active
pip install -r requirements.txt

1.4 Create .env

Create a .env file in backend/ai-docs-chat/ and copy the contents from your previously prepared .env file into it.

Example .env (replace values with your real keys):

OPENAI_API_KEY=your_openai_api_key
PINECONE_API_KEY=your_pinecone_api_key
PINECONE_ENVIRONMENT=your_pinecone_environment
MONGO_URI=your_mongodb_connection_uri

1.5 Run the backend

Start the FastAPI server with Uvicorn:

# from backend/ai-docs-chat
uvicorn src.main:app --reload


By default the server will be available at: http://localhost:8000

2. Run the frontend

Return to the repository root, install node packages, and start the dev server.

# from repo root
cd ../..        # or `cd` back to the root of the project
npm install
npm run dev


Frontend default URL (example):
http://localhost:5173/Document-Chat-AI/

Quick checklist

 Python venv created and activated in backend/ai-docs-chat

 requirements.txt in backend replaced with your prepared version

 pip install -r requirements.txt completed successfully

 .env created under backend/ai-docs-chat with correct keys

 Backend running: uvicorn src.main:app --reload

 From repo root: npm install and npm run dev completed

 Frontend reachable in browser

Troubleshooting

uvicorn not found — ensure your venv is active and uvicorn is listed in requirements.txt (or install with pip install uvicorn).

Port conflicts — if 8000 or 5173 are in use, stop the conflicting service or start the server on another port (uvicorn src.main:app --reload --port 8001).

Environment variables not loaded — confirm the .env file is in backend/ai-docs-chat and contains valid keys.

Frontend can't connect to backend — check CORS settings in the FastAPI backend and that both servers are running on expected ports.