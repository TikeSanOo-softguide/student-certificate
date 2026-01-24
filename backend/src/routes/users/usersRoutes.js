import express from "express";
import {
    login,
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
} from "../../controllers/users/usersController.js";

const router = express.Router();

router.post("/login", login);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.post("/create", createUser);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;

//user table has username email and encrypted_password fields