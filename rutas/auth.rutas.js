import express from "express";
import "dotenv/config";
import { loginController } from "../controllers/auth.controller.js";

const router = express.Router();

router.post("/login", loginController.login);

export default router;
