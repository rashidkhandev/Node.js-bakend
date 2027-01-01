import { Router } from "express";
import register from "../controllers/auth/register.js";
import login from "../controllers/auth/login.js";
import getProfile from "../controllers/auth/getProfile.js";
import deleteAccount from "../controllers/auth/deleteAccount.js";
import authenticate from "../middleware/auth.js";

const router = Router();

router.post("/signup", register);
router.post("/register", register);
router.post("/login", login);
router.get("/profile", authenticate, getProfile);
router.delete("/profile", authenticate, deleteAccount);

export default router;