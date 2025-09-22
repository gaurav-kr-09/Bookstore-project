import express from "express";
import { Signup } from "../controllers/user-controller.js";
const router = express.Router();
import { login } from "../controllers/user-controller.js";

router.post("/signup", Signup);
router.post("/login", login);

export default router;