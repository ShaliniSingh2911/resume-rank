import { useEffect, useState } from "react";
import JDMatch from "./JDMatch";
import AIResumeFeedback from "./AIResumeFeedback";
import "../styles/MyResume.css";

function MyResumes() {
  const [resumes, setResumes] = useState([]);
  const [message, setMessage] = useState("");

  // 📥 Fetch all resumes of logged-in user
  useEffect(() => {
    const fetchResumes = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:5000/api/resume/my-resumes",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.ok) {
          setResumes(data.resumes);
        } else {
          setMessage(data.message || "Failed to load resumes");
        }
      } catch (error) {
        setMessage("Something went wrong");
      }
    };

    fetchResumes();
  }, []);

  // ⬇️ Download resume
  const handleDownload = async (resumeId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/resume/download/${resumeId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "";
      document.body.appendChild(a);
      a.click();

      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      alert("Download failed");
    }
  };

  return (
    <div className="resumes-container">
      <h2>My Resumes (Ranked)</h2>

      {message && <p>{message}</p>}

      {resumes.length === 0 ? (
        <p>No resumes uploaded yet</p>
      ) : (
        [...resumes]
          .sort((a, b) => b.score - a.score)
          .map((resume, index) => {
            const isShortlisted = resume.score >= 70;

            return (
              <div className="resume-card" key={resume._id}>
                <p>
                  <b>Rank:</b> #{index + 1}
                </p>

                <p>
                  <b>Resume:</b>{" "}
                  {resume.originalFileName || resume.fileName}
                </p>

                <small>Stored as: {resume.fileName}</small>

                <p>
                  <b>Score:</b> {resume.score}
                </p>

                <p>
                  <b>Status:</b>{" "}
                  <span
                    className={
                      isShortlisted
                        ? "shortlisted"
                        : "not-shortlisted"
                    }
                  >
                    {isShortlisted
                      ? "🟢 Shortlisted"
                      : "🔴 Not Shortlisted"}
                  </span>
                </p>

                {/* ⬇️ Download */}
                <button onClick={() => handleDownload(resume._id)}>
                  ⬇️ Download Resume
                </button>

                {/* 🤖 AI Resume Feedback */}
                <AIResumeFeedback resumeId={resume._id} />

                {/* 📊 Job Description Matching */}
                <JDMatch resumeId={resume._id} />

                <p>
                  <b>Uploaded:</b>{" "}
                  {new Date(resume.createdAt).toLocaleDateString()}
                </p>
              </div>
            );
          })
      )}
    </div>
  );
}



export default MyResumes;
