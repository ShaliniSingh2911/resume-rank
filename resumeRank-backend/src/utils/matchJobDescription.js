const skillKeywords = [
  "javascript",
  "react",
  "node",
  "express",
  "mongodb",
  "html",
  "css",
  "sql",
  "python",
  "java",
  "c++",
  "data structures",
  "algorithms",
  "oop",
  "dbms",
  "computer networks"
];

function matchJobDescription(resumeText, jobDescription) {
  const resumeLower = resumeText.toLowerCase();
  const jdLower = jobDescription.toLowerCase();

  const jdSkills = skillKeywords.filter(skill =>
    jdLower.includes(skill)
  );

  const matchedSkills = jdSkills.filter(skill =>
    resumeLower.includes(skill)
  );

  const missingSkills = jdSkills.filter(
    skill => !matchedSkills.includes(skill)
  );

  const matchPercentage =
    jdSkills.length === 0
      ? 0
      : Math.round((matchedSkills.length / jdSkills.length) * 100);

  return {
    jdSkills,
    matchedSkills,
    missingSkills,
    matchPercentage,
  };
}

module.exports = matchJobDescription;
