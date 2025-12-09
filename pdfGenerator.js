const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");

// receives template text + output file name
module.exports = function generatePDF(templateText, fileName) {
    return new Promise((resolve, reject) => {
        try {
            const doc = new PDFDocument();
            const filePath = path.join(__dirname, "../../generated_pdfs", fileName);

            // ensure folder exists
            if (!fs.existsSync(path.join(__dirname, "../../generated_pdfs"))) {
                fs.mkdirSync(path.join(__dirname, "../../generated_pdfs"));
            }

            const stream = fs.createWriteStream(filePath);
            doc.pipe(stream);

            doc.fontSize(12).text(templateText, {
                align: "left"
            });

            doc.end();

            stream.on("finish", () => resolve(filePath));
            stream.on("error", reject);

        } catch (err) {
            reject(err);
        }
    });
};
