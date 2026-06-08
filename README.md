# Password Generator (Full Stack)

    frontend/   Vite + React UI that POSTs the user's choices
    backend/    Python + FastAPI service that does the generation

The browser sends { length, lower, upper, digits, symbols } to the
API; the API returns { password }. Splitting it this way is how you'd
later add rate limiting, accounts, or a shared mobile client.

## 1. Start the backend (terminal 1)
    cd backend
    python -m venv .venv && source .venv/bin/activate   # Win: .venv\Scripts\activate
    pip install -r requirements.txt
    uvicorn main:app --reload --port 8000

## 2. Start the frontend (terminal 2)
    cd frontend
    npm install
    npm run dev

Open http://localhost:5173.

## Where YOU write code (two TODO files)
    backend/main.py            -> generate_password()       (the algorithm)
    frontend/src/lib/api.js    -> generatePasswordViaApi()  (the fetch call)

Suggested order: do the backend first, test it at
http://localhost:8000/docs, THEN wire up the frontend fetch — that way
when something breaks you know which side to look at.

## Common gotcha
If the browser console shows a CORS error, make sure the backend is
running and that allow_origins in main.py matches the URL Vite printed
(it's :5173 by default, but Vite will pick another port if 5173 is busy).
