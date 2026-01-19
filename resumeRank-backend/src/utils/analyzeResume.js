const skillKeywords = require("./skillKeywords");

const analyzeResume = (resumeText) => {
  const text = resumeText.toLowerCase();

  const matchedSkills = [];

  skillKeywords.forEach((skill) => {
    if (text.includes(skill)) {
      matchedSkills.push(skill);
    }
  });

  const score = Math.round(
    (matchedSkills.length / skillKeywords.length) * 100
  );

  return {
    matchedSkills,
    score,
  };
};

module.exports = analyzeResume;
