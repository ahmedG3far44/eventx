import { Router } from "express";
import rateLimit from "express-rate-limit";
import {
  login,
  logout,
  register,
  createDefaultAdmin,
  seedUsers,
} from "../controllers/auth.controllers.js";

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // limit each IP to 5 login requests per window
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many login attempts. Please try again after 15 minutes.",
  },
});

router.post("/login", loginLimiter, login);
router.post("/register", register);
router.post("/default-admin", createDefaultAdmin);
router.post("/seed", seedUsers);
router.post("/logout", logout);

export default router;
