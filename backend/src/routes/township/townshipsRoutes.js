import express from "express";
import {
    getAllTownships,
    getTownshipById,
    createTownship,
    updateTownship,
    deleteTownship,
} from "../../controllers/townships/townshipsController.js";

const router = express.Router();

router.get("/", getAllTownships);
router.get("/:id", getTownshipById);
router.post("/create", createTownship);
router.put("/:id", updateTownship);
router.delete("/:id", deleteTownship);

export default router;

//Township table has username email and encrypted_password fields