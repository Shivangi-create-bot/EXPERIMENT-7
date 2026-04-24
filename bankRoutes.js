import express from "express";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/account", verifyToken, (req, res) => {
  res.json({ msg: "Secure Banking Data", user: req.user });
});

export default router;