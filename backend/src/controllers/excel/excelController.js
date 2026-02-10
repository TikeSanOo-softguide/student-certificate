import XLSX from "xlsx";
import path from "path";
import fs from "fs";
import Student from '../../models/students/Student.js';
import Course from "../../models/courses/Course.js";
import Township from "../../models/townships/Township.js"
import ExcelJS from 'exceljs';
// import { compare } from "bcrypt";
import multer from 'multer';

export async function exportStudentsFromExcel(req, res) {
    try {
        const students = await Student.find()
            .populate('course_id', 'name')
            .populate('township_id', 'name branch');

        // Create a new workbook and worksheet
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Students');
        console.log(workbook)

        // Add column headers
        worksheet.columns = [
            { header: 'No', key: 'no', width: 10 },
            { header: 'Name', key: 'name', width: 25 },
            { header: 'Course', key: 'courseName', width: 30 },
            { header: 'Code', key: 'code', width: 25 },
            { header: 'City', key: 'city', width: 30 },
            { header: 'Branch', key: 'branch', width: 30 },
        ];

        // Add rows
        students.forEach((student, index) => {
            worksheet.addRow({
                no: index + 1,
                city: student.township_id?.name || '-',
                courseName: student.course_id?.name || '-',
                name: student?.name || '-',
                code: student?.code || '-',
                branch: student?.branch || '',
            });
        });

        // Styling header row (optional)
        worksheet.getRow(1).font = { bold: true };

        // Set response headers
        res.setHeader(
            'Content-Type',
            'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        );
        res.setHeader(
            'Content-Disposition',
            'attachment; filename=students.xlsx'
        );

        // Write workbook to response
        await workbook.xlsx.write(res);
        res.status(200).end();
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Excel export မအောင်မြင်ပါ' });
    }
}


const upload = multer({ dest: "uploads/" });

export const importStudentsFromExcel = [
    upload.single("file"),

    async (req, res) => {
        try {
            const file = req.file;

            if (!file) {
                return res.status(400).json({ message: "Excel ဖိုင် တင်ပါ" });
            }

            // 📖 Read Excel
            const workbook = XLSX.readFile(file.path);
            const sheetName = workbook.SheetNames[0];

            const rows = XLSX.utils.sheet_to_json(
                workbook.Sheets[sheetName]
            );

            /*
              Excel Columns:
              Name | Course | Code | City | Branch
            */

            const results = [];

            for (const row of rows) {
                const studentName = row.Name?.trim();
                const courseName = row.Course?.trim();
                const code = row.Code;
                const city = row.City?.trim();
                const branch = row.Branch?.trim();

                // ❗ required fields
                if (!studentName || !code || !city || !courseName) {
                    console.log("⚠ Missing fields:", row);
                    continue;
                }

                // 🔍 Find township
                const township = await Township.findOne({
                    name: new RegExp(`^${city}$`, "i"),
                    ...(branch && { branch: new RegExp(`^${branch}$`, "i") }),
                });

                if (!township) {
                    console.log(`❌ Township not found: ${city} / ${branch}`);
                    continue;
                }

                // 🔍 Find course for this township
                let course = await Course.findOne({
                    name: courseName,
                    township_id: township._id,
                });

                // ➕ Create course if not exist
                if (!course) {
                    course = await Course.create({
                        name: courseName,
                        township_id: township._id,
                    });

                    console.log(`✅ Course created: ${courseName} (${township.name})`);
                }

                // 🚫 Prevent duplicate student code
                const existingStudent = await Student.findOne({ code });
                if (existingStudent) {
                    console.log(`⚠ Duplicate student code skipped: ${code}`);
                    continue;
                }

                // 💾 Save student
                const student = await Student.create({
                    name: studentName,
                    code,
                    status: "incomplete",
                    course_id: course._id,
                    township_id: township._id,
                });

                results.push(student);
            }

            // 🗑 delete temp upload file
            fs.unlinkSync(file.path);

            return res.status(200).json({
                message: "Students import အောင်မြင်ပါသည်",
                count: results.length,
            });

        } catch (error) {
            console.error("❌ Import error:", error);

            return res.status(500).json({
                message: "Excel import မအောင်မြင်ပါ",
                error: error.message,
            });
        }
    },
];