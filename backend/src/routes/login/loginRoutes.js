import express from "express";
import {
    login,
} from "../../controllers/users/usersController.js";

const router = express.Router();

router.post("/", login);
export default router;

//user table has username email and encrypted_password fields