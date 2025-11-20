import express from "express";
import { getUserById, updateUser, deleteUser, getAllUsers } from "../controllers/UserController.js";
import upload from "../multerconfig.js";
const userRouter = express.Router();

userRouter.get("/:id", getUserById);
userRouter.put("/:id",upload.single("profilepicture"), updateUser);
userRouter.delete("/:id", deleteUser);
userRouter.get("/", getAllUsers)

export default userRouter;
