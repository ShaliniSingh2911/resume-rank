const express = require("express");
const router = express.Router();
const path = require("path");

const authMiddleware = require("../middleware/authMiddleware");
const parseResume = require("../utils/parseResume");
const Resume = require("../models/Resume");
const openai = require("../config/openai");

// 🤖 AI Resume Feedback
router.post("/resume-feedback/:id", authMiddleware, async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    if (resume.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const filePath = path.join(
      process.cwd(),
      "uploads",
      resume.fileName
    );

    const resumeText = await parseResume(filePath);

    const prompt = `
Analyze the following resume and provide:
1. Strengths
2. Weaknesses
3. Suggestions for improvement

Resume:
${resumeText}
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "user", content: prompt }
      ],
    });

    res.status(200).json({
      feedback: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error("AI FEEDBACK ERROR 👉", error);
    res.status(500).json({ message: "AI feedback failed" });
  }
});

module.exports = router;
