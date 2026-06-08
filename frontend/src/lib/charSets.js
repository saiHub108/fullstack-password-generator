// Only used by the UI here (to render one checkbox per set).
// The ACTUAL generation lives in the backend, which has its own
// copy of these sets. Keep the KEYS in sync with the backend.
export const CHAR_SETS = {
  lower:   "abcdefghijklmnopqrstuvwxyz",
  upper:   "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  digits:  "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.<>?",
};
