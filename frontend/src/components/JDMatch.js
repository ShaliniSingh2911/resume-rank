import { useState } from "react";

function JDMatch({ resumeId }) {
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState("");

  const handleMatch = async () => {
    if (!jobDescription) {
      setMessage("Please enter a job description");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/resume/match/${resumeId}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            jobDescription,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setResult(data.result);
        setMessage(data.message);
      } else {
        setMessage(data.message || "Matching failed");
      }
    } catch (error) {
      setMessage("Something went wrong");
    }
  };

  return (
    <div style={{ marginTop: "10px" }}>
      <h4>Match with Job Description</h4>

      <textarea
        rows="5"
        cols="50"
        placeholder="Paste job description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={handleMatch}>Match Job</button>

      {message && <p>{message}</p>}

      {result && (
        <div>
          <h4>Match Result</h4>

          <p><b>Match Percentage:</b> {result.matchPercentage}%</p>

          <p><b>Matched Skills:</b></p>
          <ul>
            {result.matchedSkills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>

          <p><b>Missing Skills:</b></p>
          <ul>
            {result.missingSkills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default JDMatch;
