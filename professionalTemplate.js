module.exports = function professionalTemplate(data) {
    return `
*******************************
        ${data.name}
*******************************
Contact:
Email: ${data.email}
Phone: ${data.phone}

PROFESSIONAL SUMMARY:
${data.summary}

CORE SKILLS:
${data.skills}

WORK EXPERIENCE:
${data.experience}

PROJECT WORK:
${data.projects}

ACADEMIC DETAILS:
${data.education}

AI IMPROVEMENTS:
${data.suggestions}
`;
};
