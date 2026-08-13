const express = require("express");
const router = express.Router();

const db = require("../config/db");


// ADD TOPIC TO WATCHLIST

router.post("/add", (req, res) => {

    const { user_id, topic } = req.body;

    const query =
        "INSERT INTO watchlist (user_id, topic) VALUES (?, ?)";

    db.query(query, [user_id, topic], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.status(201).json({
            message: "Topic added to watchlist"
        });

    });

});


// GET USER WATCHLIST

router.get("/:userId", (req, res) => {

    const userId = req.params.userId;

    const query =
        "SELECT * FROM watchlist WHERE user_id = ? ORDER BY created_at DESC";

    db.query(query, [userId], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});


// DELETE WATCHLIST TOPIC

router.delete("/delete/:id", (req, res) => {

    const watchlistId = req.params.id;

    const query =
        "DELETE FROM watchlist WHERE id = ?";

    db.query(query, [watchlistId], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        // CHECK IF TOPIC EXISTS

        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: "Watchlist topic not found"
            });

        }

        res.json({
            message: "Topic removed from watchlist"
        });

    });

});

// CLEAR ENTIRE WATCHLIST

router.delete("/clear/:userId", (req, res) => {

    const userId = req.params.userId;

    const query =
        "DELETE FROM watchlist WHERE user_id = ?";

    db.query(query, [userId], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        // CHECK IF WATCHLIST EXISTS

        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: "No watchlist topics found"
            });

        }

        res.json({
            message: "Entire watchlist cleared"
        });

    });

});

module.exports = router;