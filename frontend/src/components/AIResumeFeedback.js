import { useState } from "react";
import "../styles/MyResume.css";

function AIResumeFeedback({ resumeId }) {
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getFeedback = async () => {
    try {
      setLoading(true);
      setError("");
      setFeedback("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/ai/resume-feedback/${resumeId}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "AI feedback failed");
        return;
      }

      setFeedback(data.feedback);
    } catch (err) {
      setError("Something went wrong while calling AI");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ marginTop: "10px" }}>
      <button onClick={getFeedback} disabled={loading}>
        {loading ? "Analyzing..." : "🤖 Get AI Resume Feedback"}
      </button>

      {loading && (
        <div className="ai-loading">
          <div className="spinner"></div>
          <span>AI is analyzing your resume...</span>
        </div>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}

      {feedback && (
        <div className="ai-feedback">
          <div className="ai-title">AI Resume Feedback</div>
          {feedback}
        </div>
      )}
    </div>
  );
}

export default AIResumeFeedback;
