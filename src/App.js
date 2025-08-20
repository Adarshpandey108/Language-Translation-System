import React, { useState } from "react";

const languages = [
  { code: "hi_IN", label: "Hindi" },
  { code: "ta_IN", label: "Tamil" },
  { code: "bn_IN", label: "Bengali" },
  { code: "gu_IN", label: "Gujarati" },
  { code: "kn_IN", label: "Kannada" },
  { code: "ml_IN", label: "Malayalam" },
  { code: "mr_IN", label: "Marathi" },
  { code: "pa_IN", label: "Punjabi" },
  { code: "te_IN", label: "Telugu" },
  { code: "ur_IN", label: "Urdu" }
];

export default function App() {
  const [text, setText] = useState("");
  const [targetLang, setTargetLang] = useState("hi_IN");
  const [translation, setTranslation] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTranslate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    setTranslation("");
    setError("");
    try {
      const res = await fetch("http://localhost:8000/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, target_lang: targetLang })
      });
      if (!res.ok) throw new Error("Translation API error");
      const data = await res.json();
      setTranslation(data.translation);
    } catch (err) {
      setError("Failed to fetch translation. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>
          English to Indian Languages Translator
        </h1>

        <textarea
          placeholder="Type English text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          style={styles.textarea}
          disabled={loading}
        />

        <select
          value={targetLang}
          onChange={(e) => setTargetLang(e.target.value)}
          style={styles.select}
          disabled={loading}
        >
          {languages.map(({ code, label }) => (
            <option value={code} key={code}>
              {label}
            </option>
          ))}
        </select>

        <button
          onClick={handleTranslate}
          disabled={loading || !text.trim()}
          style={{
            ...styles.button,
            ...(loading || !text.trim() ? styles.buttonDisabled : {}),
          }}
          aria-busy={loading}
        >
          {loading ? <Loader /> : "Translate"}
        </button>

        {error && <div style={styles.error}>{error}</div>}

        {translation && (
          <div style={styles.translationBox}>
            {translation}
          </div>
        )}
      </div>

      {/* Background gradient animation */}
      <style>{`
        @keyframes backgroundShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
      `}</style>
    </div>
  );
}

function Loader() {
  return (
    <div style={styles.loader} aria-label="Loading">
      <div style={styles.dot} />
      <div style={{ ...styles.dot, animationDelay: "0.2s" }} />
      <div style={{ ...styles.dot, animationDelay: "0.4s" }} />
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% {
            transform: scale(0);
            opacity: 0.7;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    padding: "40px 20px",
    background: "linear-gradient(270deg, #6a11cb, #2575fc, #ff512f, #f09819)",
    backgroundSize: "800% 800%",
    animation: "backgroundShift 20s ease infinite",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  container: {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    maxWidth: 580,
    width: "100%",
    borderRadius: 20,
    padding: 32,
    boxShadow:
      "0 10px 30px rgba(0,0,0,0.15), 0 6px 12px rgba(0,0,0,0.1)",
    color: "#222",
    textAlign: "center",
  },
  title: {
    fontSize: 28,
    marginBottom: 30,
    fontWeight: "bold",
    color: "#333",
  },
    textarea: {
    width: "100%",
    borderRadius: 12,
    padding: 18,
    fontSize: 18,
    border: "2px solid #222",
    minHeight: 120,
    maxHeight: 120,    // Ensures fixed height
    height: 120,       // Ensures fixed height
    marginBottom: 24,
    boxSizing: "border-box",
    resize: "none",    // Disable resizing
    background: "#fff",
    outline: "none",
    boxShadow: "0 2px 8px rgba(99,99,255,0.07)",
    transition: "border-color 0.2s",
  },

  select: {
    width: "100%",
    fontSize: 18,
    padding: 14,
    borderRadius: 12,
    border: "2px solid #ddd",
    marginBottom: 28,
    cursor: "pointer",
    transition: "border-color 0.3s",
  },
  button: {
    width: "100%",
    padding: "16px 0",
    fontSize: 22,
    fontWeight: "700",
    borderRadius: 14,
    border: "none",
    background:
      "linear-gradient(45deg, #6a11cb, #2575fc, #ff512f, #f09819)",
    backgroundSize: "400% 400%",
    animation: "backgroundShift 10s ease infinite",
    color: "#fff",
    cursor: "pointer",
    boxShadow:
      "0 6px 20px rgba(255, 81, 47, 0.6), 0 6px 12px rgba(97, 113, 254, 0.6)",
    transition: "filter 0.3s ease",
  },
  buttonDisabled: {
    filter: "grayscale(0.7)",
    cursor: "not-allowed",
  },
  loader: {
    display: "flex",
    justifyContent: "center",
    gap: 12,
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: "50%",
    backgroundColor: "#fff",
    animation: "bounce 1.4s infinite ease-in-out both",
  },
  error: {
    marginTop: 20,
    color: "#d62828",
    fontWeight: "700",
  },
  translationBox: {
    marginTop: 35,
    padding: 24,
    backgroundColor: "#f3f4f6",
    borderRadius: 16,
    boxShadow: "0 4px 25px rgba(0,0,0,0.1)",
    fontSize: 22,
    fontWeight: "600",
    whiteSpace: "pre-wrap",
    color: "#111",
    minHeight: 90,
    textAlign: "center",
  },
};
