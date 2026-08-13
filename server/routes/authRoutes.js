const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("../config/db");

// REGISTER USER
router.post("/register", async (req, res) => {
    try {
        const { name, email, password, preferences } = req.body;
        // CHECK IF USER EXISTS
        const checkQuery = "SELECT * FROM users WHERE email = ?";
        db.query(checkQuery, [email], async (err, result) => {
            if (err) {
                return res.status(500).json(err);
            }
            if (result.length > 0) {
                return res.status(400).json({
                    message: "User already exists"
                });
            }
            // HASH PASSWORD
            const hashedPassword = await bcrypt.hash(password, 10);
            // INSERT USER
            const insertQuery =
                "INSERT INTO users(name,email,password,preferences) VALUES(?,?,?,?)";
            db.query(
                insertQuery,
                [name, email, hashedPassword, preferences],
                (err, result) => {
                    if (err) {
                        return res.status(500).json(err);
                    }
                    res.status(201).json({
                        message: "User registered successfully"
                    });
               }
            );
        });
    } catch (error) {
        res.status(500).json(error);
    }
});

// LOGIN USER
router.post("/login", (req, res) => {
    const { email, password } = req.body;
    const query = "SELECT * FROM users WHERE email = ?";
    db.query(query, [email], async (err, result) => {
        if (err) {
            return res.status(500).json(err);
        }
        if (result.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        const user = result[0];
        // CHECK PASSWORD
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                message: "Invalid credentials"
            });
        }
        // GENERATE JWT TOKEN
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );
        res.json({
            message: "Login successful",
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                preferences: user.preferences
            }
        });
    });
});
module.exports = router;