import { Router } from "express";
import { register } from "../controllers/auth.controller.js";
import { registerValidation } from "../validators/auth.validators.js";
import { validate } from "../middleware/validate.js";

const router = Router();

// POST /api/register
router.post("/register", registerValidation, validate, register);

export default router;
