module.exports = function simpleTemplate(data) {
    return `
${data.name}
Email: ${data.email} | Phone: ${data.phone}

SUMMARY:
${data.summary}

SKILLS:
${data.skills}

EXPERIENCE:
${data.experience}

PROJECTS:
${data.projects}

EDUCATION:
${data.education}

SUGGESTIONS:
${data.suggestions}
`;
};
