
import { useState, type FormEvent } from "react";
import "./App.css";

function App() {
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");

  const handleShorten = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!url.trim()) {
      setError("Please enter a URL.");
      return;
    }

    try {
      const parsedUrl = new URL(url);

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        setError("Please enter a valid HTTP or HTTPS URL.");
        return;
      }

      setError("");
      alert("Valid URL! Ready to shorten.");
    } catch {
      setError("Please enter a valid URL.");
    }
  };

  return (
    <div className="url-container">
      <div className="url-card">
        <div className="brand">
          <span className="brand-icon">✦</span>
          <span>URL Shortener</span>
        </div>

        <h1>Make your links shorter.</h1>

        <p className="description">
          Paste your long URL below and make it short,
          simple and easy to share.
        </p>

        <form onSubmit={handleShorten}>
          <label htmlFor="url">Enter your URL</label>

          <input
            id="url"
            type="url"
            placeholder="https://example.com/your-long-url"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              setError("");
            }}
          />

          {error && <p className="error">{error}</p>}

          <button type="submit">
            Shorten URL →
          </button>
        </form>

        <p className="footer">
          Simple. Fast. Easy to share.
        </p>
      </div>
    </div>
  );
}

export default App;
