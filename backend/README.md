# Backend — FastAPI

## Setup
    python -m venv .venv
    source .venv/bin/activate        # Windows: .venv\Scripts\activate
    pip install -r requirements.txt

## Run
    uvicorn main:app --reload --port 8000

Visit http://localhost:8000/docs for an auto-generated test UI where
you can POST to /api/generate without touching the frontend.

## Where YOU write code
  main.py -> generate_password()   (Steps 1-3)

The length validation, error handling, and CORS are done for you.
