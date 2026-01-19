const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // 🔐 Server-generated filename (used internally)
    fileName: {
      type: String,
      required: true,
    },

    // 👤 User-uploaded original filename (for UI)
    originalFileName: {
      type: String,
      required: true,
    },

    matchedSkills: {
      type: [String],
      default: [],
    },

    score: {
      type: Number,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);
