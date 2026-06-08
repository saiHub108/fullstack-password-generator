import { useState } from "react";
import { CHAR_SETS } from "../lib/charSets.js";
import { generatePasswordViaApi } from "../lib/api.js";

export default function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    lower: true, upper: true, digits: true, symbols: true,
  });
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  // Because the API call is async, we track a loading flag so we
  // can disable the button and show feedback while we wait.
  const [loading, setLoading] = useState(false);

  const toggleOption = (key) =>
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));

  // Note this handler is `async`: the password now comes back from
  // the network, so we await the API and handle failures.
  const handleGenerate = async () => {
    setError("");
    setLoading(true);
    try {
      const pw = await generatePasswordViaApi(length, options);
      setPassword(pw);
    } catch (e) {
      setPassword("");
      setError(e.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (password) navigator.clipboard.writeText(password);
  };

  return (
    <div>
      <div>
        <label>
          Length: {length}
          <input
            type="range"
            min="4"
            max="64"
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
          />
        </label>
      </div>

      {Object.keys(CHAR_SETS).map((key) => (
        <label key={key}>
          <input
            type="checkbox"
            checked={options[key]}
            onChange={() => toggleOption(key)}
          />{" "}
          {key}
        </label>
      ))}

      <button onClick={handleGenerate} disabled={loading}>
        {loading ? "Generating..." : "Generate"}
      </button>

      {error && <p className="error">{error}</p>}

      <p className="password-output">{password}</p>
      {password && <button onClick={handleCopy}>Copy</button>}
    </div>
  );
}
