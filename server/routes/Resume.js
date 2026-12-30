import express from "express";
import { addResume, editResume, getResume } from "../controllers/Resume.js";

const router = express.Router();

router.post("/create", addResume);
router.get("/:resumeId", getResume);
router.put("/update/:resumeId", editResume);

export default router;
