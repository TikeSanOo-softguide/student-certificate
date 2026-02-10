import express from "express";
import {
    importStudentsFromExcel, exportStudentsFromExcel
} from "../../controllers/excel/excelController.js";

const router = express.Router();

router.get("/export-excel", exportStudentsFromExcel);
router.post("/import-excel", importStudentsFromExcel);

export default router;