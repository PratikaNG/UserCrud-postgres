import { Router } from "express";
import { createUser, deleteUser, getAllUsers, getUserById, updateUserById } from "../controllers/userController.js";

const router = Router();

router.post("/user",createUser)
router.get("/user",getAllUsers)
router.get("/user/:id",getUserById)
router.put("/user/:id",updateUserById)
router.delete("/user/:id",deleteUser)


export default router