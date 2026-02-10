import puppeteer from "puppeteer";
import { PDFDocument } from "pdf-lib";
import { pdfTemplate } from "../../templates/pdf/pdfTemplate.js";
import Student from "../../models/students/Student.js";

export const generatePdf = async (req, res) => {
    try {
        const { data: students } = req.body;
        if (!students || students.length === 0) {
            return res.status(400).json({ error: "ကျောင်းသားအချက်အလက် မရှိပါ။" });
        }
        // console.log()
        const mergedPdf = await PDFDocument.create();

        // Launch puppeteer once
        const browser = await puppeteer.launch({
            headless: "new",
            args: ["--no-sandbox", "--disable-setuid-sandbox"],
        });

        for (const student of students) {
            const html = pdfTemplate(student);
            const page = await browser.newPage();
            await page.setContent(html, { waitUntil: "networkidle0" });

            const pdfBuffer = await page.pdf({
                format: "A4",
                printBackground: true,
            });

            const pdfDoc = await PDFDocument.load(pdfBuffer);
            const copiedPages = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
            copiedPages.forEach((page) => mergedPdf.addPage(page));

            await page.close();
        }

        await browser.close();

        // 2️⃣ If PDF success → update status
        const studentId = students.map(item => item.id)
        await Student.findByIdAndUpdate(studentId, {
            status: "complete",
        });

        const mergedPdfBytes = await mergedPdf.save();

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", "inline; filename=students.pdf");
        res.status(200).send(Buffer.from(mergedPdfBytes));
    } catch (err) {
        console.error("PDF ဖန်တီးခြင်း error:", err);
        return res.status(500).json({ error: "PDF ဖန်တီးခြင်း မအောင်မြင်ပါ။" });
    }
};
