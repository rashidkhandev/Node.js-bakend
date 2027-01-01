import { Router } from "express";
import create from "../models/student/create.js";

const router = Router();

router.post("/create", create);

export default router;