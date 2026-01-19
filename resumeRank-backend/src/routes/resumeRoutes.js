const express = require("express");
const router = express.Router();
const path = require("path");

// Middleware & utils
const upload = require("../config/multer");
const authMiddleware = require("../middleware/authMiddleware");
const parseResume = require("../utils/parseResume");
const analyzeResume = require("../utils/analyzeResume");
const matchJobDescription = require("../utils/matchJobDescription");

// Model
const Resume = require("../models/Resume");


// ==================================================
// 📤 UPLOAD + PARSE + ANALYZE RESUME
// ==================================================
router.post(
  "/upload",
  authMiddleware,
  upload.single("resume"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const filePath = path.join(
        process.cwd(),
        "uploads",
        req.file.filename
      );

      // 1️⃣ Parse resume PDF
      const resumeText = await parseResume(filePath);

      // 2️⃣ Analyze resume (skills + score)
      const analysis = analyzeResume(resumeText);

      // 3️⃣ Save resume in DB
      const resume = new Resume({
        user: req.user._id,
        fileName: req.file.filename,              // server filename
        originalFileName: req.file.originalname,  // user filename
        matchedSkills: analysis.matchedSkills,
        score: analysis.score,
      });

      await resume.save();

      res.status(201).json({
        message: "Resume analyzed and saved successfully",
        resume: {
          id: resume._id,
          originalFileName: resume.originalFileName,
          storedFileName: resume.fileName,
          matchedSkills: resume.matchedSkills,
          score: resume.score,
        },
      });
    } catch (error) {
      console.error("UPLOAD ERROR 👉", error);
      res.status(500).json({ message: "Error uploading resume" });
    }
  }
);


// ==================================================
// 📄 GET ALL RESUMES OF LOGGED-IN USER
// ==================================================
router.get("/my-resumes", authMiddleware, async (req, res) => {
  try {
    const resumes = await Resume.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({ resumes });
  } catch (error) {
    console.error("FETCH RESUMES ERROR 👉", error);
    res.status(500).json({ message: "Error fetching resumes" });
  }
});


// ==================================================
// 📥 DOWNLOAD RESUME (SECURE)
// ==================================================
router.get("/download/:id", authMiddleware, async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    // Ensure user owns the resume
    if (resume.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized access" });
    }

    const filePath = path.join(
      process.cwd(),
      "uploads",
      resume.fileName
    );

    // Download with original filename
    res.download(filePath, resume.originalFileName);
  } catch (error) {
    console.error("DOWNLOAD ERROR 👉", error);
    res.status(500).json({ message: "Error downloading resume" });
  }
});


// ==================================================
// 📊 MATCH RESUME WITH JOB DESCRIPTION (ATS CORE)
// ==================================================
router.post("/match/:id", authMiddleware, async (req, res) => {
  try {
    const { jobDescription } = req.body;

    if (!jobDescription) {
      return res.status(400).json({
        message: "Job description is required",
      });
    }

    const resume = await Resume.findById(req.params.id);

    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }

    // Ownership check
    if (resume.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized access" });
    }

    const filePath = path.join(
      process.cwd(),
      "uploads",
      resume.fileName
    );

    const resumeText = await parseResume(filePath);

    const matchResult = matchJobDescription(
      resumeText,
      jobDescription
    );

    res.status(200).json({
      message: "Job description matched successfully",
      result: matchResult,
    });
  } catch (error) {
    console.error("JD MATCH ERROR 👉", error);
    res.status(500).json({ message: "Job description matching failed" });
  }
});

module.exports = router;
