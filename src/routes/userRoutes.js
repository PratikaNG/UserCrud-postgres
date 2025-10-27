import { Router } from "express";
import { createUser, deleteUser, getAllUsers, getUserById, updateUserById } from "../controllers/userController.js";
import validateUser from "../middlewares/inputValidator.js";

const router = Router();

router.post("/user",validateUser,createUser)
router.get("/user",getAllUsers)
router.get("/user/:id",getUserById)
router.put("/user/:id",validateUser,updateUserById)
router.delete("/user/:id",deleteUser)


export default router