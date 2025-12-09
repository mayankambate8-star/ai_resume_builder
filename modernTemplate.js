module.exports = function modernTemplate(data) {
    return `
===============================
           ${data.name}
===============================
Email: ${data.email}
Phone: ${data.phone}

-------------------------------
SUMMARY
-------------------------------
${data.summary}

-------------------------------
SKILLS
-------------------------------
${data.skills}

-------------------------------
EXPERIENCE
-------------------------------
${data.experience}

-------------------------------
PROJECTS
-------------------------------
${data.projects}

-------------------------------
EDUCATION
-------------------------------
${data.education}

-------------------------------
AI SUGGESTIONS
-------------------------------
${data.suggestions}
`;
};
