import express from "express";
import { getDB } from "../db/index.js";
import bcrypt from "bcrypt";

const router = express.Router();

// POST /auth/register - register user
router.post("/register", async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ error: "Username and password are required" });
    }

    const db = getDB();
    const usersCollection = db.collection("users");

    const existingUser = await usersCollection.findOne({ username });
    if (existingUser) {
      return res.status(409).json({ error: "Username already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await usersCollection.insertOne({
      username,
      password: hashedPassword,
      createdAt: new Date(),
    });

    res.status(201).json({
      success: true,
      data: { id: result.insertedId, username },
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// POST /auth/login - login user
router.post("/login", (req, res) => {});

export default router;
