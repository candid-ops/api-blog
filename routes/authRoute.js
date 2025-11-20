import express from "express";
import { Register, Login,} from "../controllers/authController.js";

const UserRouter = express.Router();

// Register route
UserRouter.post("/Register", Register);

// Login route
UserRouter.post("/Login", Login);


export default UserRouter;
