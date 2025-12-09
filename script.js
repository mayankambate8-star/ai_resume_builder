const form = document.getElementById("resumeForm");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    resultDiv.innerHTML = "Generating resume...";

    try {
        const res = await fetch("http://localhost:5000/api/resume/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const json = await res.json();

        if(json.status === "success") {
            resultDiv.innerHTML = `
                <h3>Resume Generated!</h3>
                <p><strong>Suggestions:</strong> ${json.resume.suggestions}</p>
                <a href="http://localhost:5000/${json.pdfPath}" target="_blank">Download PDF</a>
            `;
        } else {
            resultDiv.innerHTML = "Error generating resume.";
        }
    } catch (err) {
        console.error(err);
        resultDiv.innerHTML = "Server error.";
    }
});
