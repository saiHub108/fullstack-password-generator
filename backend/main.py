"""
FastAPI password-generation service.

Run it:
    pip install -r requirements.txt
    uvicorn main:app --reload --port 8000

Then the interactive docs are at http://localhost:8000/docs
"""
import secrets

from fastapi import FastAPI, HTTPException  # type: ignore[import]
from starlette.middleware.cors import CORSMiddleware # type: ignore
from pydantic import BaseModel

app = FastAPI(title="Password Generator API")

# CORS: the browser blocks cross-origin requests by default, so we
# must explicitly allow the Vite dev server's origin to call us.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite's default dev port
    allow_methods=["*"],
    allow_headers=["*"],
)

# The KEYS must match what the frontend sends in the request body.
CHAR_SETS = {
    "lower":   "abcdefghijklmnopqrstuvwxyz",
    "upper":   "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    "digits":  "0123456789",
    "symbols": "!@#$%^&*()-_=+[]{};:,.<>?",
}


class GenRequest(BaseModel):
    """Shape of the JSON body the frontend POSTs.

    Pydantic validates this automatically: if the client sends the
    wrong types, FastAPI returns a 422 before your code even runs.
    The values below are the defaults used when a field is omitted.
    """
    length: int = 16
    lower: bool = True
    upper: bool = True
    digits: bool = True
    symbols: bool = True


def generate_password(req: GenRequest) -> str:
    # ───────────────────────────────────────────────────────────────
    # STEP 1: Build the pool of allowed characters.
    #
    #   Hint: loop over CHAR_SETS.items() and append `chars` whenever
    #         the matching field on `req` is True. You can read a
    #         field by name with getattr(req, key).
    #
    #       pool = ""
    #       for key, chars in CHAR_SETS.items():
    #           if getattr(req, key):
    #               pool += chars
    # ───────────────────────────────────────────────────────────────
    pool = ""
    for key, chars in CHAR_SETS.items():
        if getattr(req, key):
            pool += chars

    # ───────────────────────────────────────────────────────────────
    # STEP 2: Guard against an empty pool.
    #
    #   Hint: if not pool:
    #             raise ValueError("Select at least one character set")
    #   (The endpoint below turns this into a clean HTTP 400.)
    # ───────────────────────────────────────────────────────────────
    if not pool:
        raise ValueError("Select at least one character set")

    # ───────────────────────────────────────────────────────────────
    # STEP 3: Build the password.
    #
    #   `secrets.choice` is the SECURE, unbiased picker — use it, not
    #   the `random` module, for anything password-related.
    #
    #       return "".join(secrets.choice(pool) for _ in range(req.length))
    # ───────────────────────────────────────────────────────────────
    return "".join(secrets.choice(pool) for _ in range(req.length))


@app.post("/api/generate")
def generate(req: GenRequest):
    # Length validation is done here (the "controller") rather than in
    # generate_password, so the pure function stays focused on logic.
    if not 4 <= req.length <= 128:
        raise HTTPException(status_code=400, detail="length must be between 4 and 128")

    # Translate the domain error (ValueError) into an HTTP 400.
    try:
        return {"password": generate_password(req)}
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))


@app.get("/health")
def health():
    """Tiny endpoint so you can confirm the server is up."""
    return {"status": "ok"}
