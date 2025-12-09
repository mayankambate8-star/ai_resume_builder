const axios = require("axios");
const PDFDocument = require("pdfkit");
const fs = require("fs");
require("dotenv").config();

// MAIN AI FUNCTION
async function callAI(prompt) {
    const apiKey = process.env.OPENAI_API_KEY;

    const response = await axios.post(
        "https://api.openai.com/v1/chat/completions",
        {
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
        },
        {
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${apiKey}`,
            },
        }
    );

    return response.data.choices[0].message.content;
}

// CONTROLLER FUNCTION
exports.generateResume = async (req, res) => {
    try {
        const userData = req.body;

        const prompt = `
You are an AI Resume Expert. Convert the user's details into:
1. Professional summary
2. Improved grammar (AUTO CORRECT)
3. Better phrasing
4. ATS-friendly keywords
5. Polished skills section
6. Stronger experience/project lines
7. Provide SMART SUGGESTIONS to improve the resume

User Input:
${JSON.stringify(userData)}

Return output in JSON format:
{
 "summary": "",
 "skills": "",
 "experience": "",
 "projects": "",
 "education": "",
 "suggestions": ""
}
`;

        const aiOutput = await callAI(prompt);
        const parsed = JSON.parse(aiOutput);

        res.json({
            status: "success",
            resume: parsed,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "AI error occurred" });
    }
};
