// All network calls to the backend live here, so the component
// never has to think about fetch/URLs/JSON directly.

const API_BASE = "http://localhost:8000";

/**
 * Ask the backend to generate a password.
 *
 * @param {number} length
 * @param {Object} options  { lower, upper, digits, symbols }
 * @returns {Promise<string>} resolves to the generated password
 */
export async function generatePasswordViaApi(length, options) {
  // ───────────────────────────────────────────────────────────────
  // STEP 1: Send a POST request to `${API_BASE}/api/generate`.
  //
  //   The backend expects a JSON body shaped like:
  //       { "length": 16, "lower": true, "upper": true,
  //         "digits": true, "symbols": true }
  //   so we spread `options` alongside `length`.
  //
  //   const res = await fetch(`${API_BASE}/api/generate`, {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({ length, ...options }),
  //   });
  // ───────────────────────────────────────────────────────────────
  const res = await fetch(`${API_BASE}/api/generate`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ length, ...options }),
  });

  // ───────────────────────────────────────────────────────────────
  // STEP 2: Handle errors. FastAPI returns a non-2xx status with a
  //         body like { "detail": "length must be between 4 and 128" }.
  //
  //   if (!res.ok) {
  //     const errBody = await res.json().catch(() => ({}));
  //     throw new Error(errBody.detail || `Request failed (${res.status})`);
  //   }
  // ───────────────────────────────────────────────────────────────
  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.detail || `Request failed (${res.status})`);
  }

  // ───────────────────────────────────────────────────────────────
  // STEP 3: Parse the success body and return the password.
  //         Success shape: { "password": "....." }
  //
  //   const data = await res.json();
  //   return data.password;
  // ───────────────────────────────────────────────────────────────
  const data = await res.json();
  return data.password;
}
