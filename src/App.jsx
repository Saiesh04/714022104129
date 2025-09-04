import React, { useState } from "react";

export default function UrlShortener() {
  const [inputs, setInputs] = useState(
    Array(5).fill({ longUrl: "", validity: "", shortcode: "" })
  );
  const [results, setResults] = useState([]);

  const handleChange = (index, field, value) => {
    const newInputs = [...inputs];
    newInputs[index] = { ...newInputs[index], [field]: value };
    setInputs(newInputs);
  };

  const validateUrl = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newResults = [];

    inputs.forEach((item, i) => {
      if (item.longUrl.trim() !== "") {
        if (!validateUrl(item.longUrl)) {
          newResults.push({
            error: `Row ${i + 1}: Invalid URL.`,
          });
          return;
        }

        const shortcode =
          item.shortcode.trim() || Math.random().toString(36).substring(2, 7);
        const validity = item.validity ? `${item.validity} mins` : "Not set";

        newResults.push({
          original: item.longUrl,
          short: `https://short.ly/${shortcode}`,
          validity,
        });
      }
    });

    setResults(newResults);
  };

  return (
    <div style={{ fontFamily: "Arial", margin: "20px" }}>
      <h2>URL Shortener Page</h2>
      <form onSubmit={handleSubmit}>
        {inputs.map((input, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <input
              type="text"
              placeholder="Enter long URL"
              value={input.longUrl}
              onChange={(e) => handleChange(index, "longUrl", e.target.value)}
              style={{ marginRight: "8px" }}
            />
            <input
              type="number"
              placeholder="Validity (mins)"
              value={input.validity}
              onChange={(e) => handleChange(index, "validity", e.target.value)}
              style={{ marginRight: "8px" }}
            />
            <input
              type="text"
              placeholder="Preferred shortcode"
              value={input.shortcode}
              onChange={(e) => handleChange(index, "shortcode", e.target.value)}
            />
          </div>
        ))}
        <button type="submit">Shorten URLs</button>
      </form>

      <div style={{ marginTop: "20px" }}>
        <h3>Results</h3>
        {results.length === 0 && <p>No shortened URLs yet.</p>}
        {results.map((res, i) =>
          res.error ? (
            <p key={i} style={{ color: "red" }}>
              {res.error}
            </p>
          ) : (
            <div key={i} style={{ marginBottom: "10px" }}>
              <p>
                <strong>Original:</strong> {res.original}
              </p>
              <p>
                <strong>Shortened:</strong>{" "}
                <a href={res.original} target="_blank" rel="noreferrer">
                  {res.short}
                </a>
              </p>
              <p>
                <strong>Validity:</strong> {res.validity}
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}
