import express from "express";
import { generatePdf } from "./../../controllers/pdf/pdfController.js";

const router = express.Router();

router.post("/generate-pdf", generatePdf);
export default router;