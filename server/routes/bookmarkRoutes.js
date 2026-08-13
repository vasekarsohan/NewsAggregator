const express = require("express");
const router = express.Router();

const db = require("../config/db");


// ADD BOOKMARK

router.post("/add", (req, res) => {

    const {
        user_id,
        title,
        description,
        image_url,
        news_url,
        category
    } = req.body;

    // CHECK DUPLICATE

    const checkQuery =
        "SELECT * FROM bookmarks WHERE user_id = ? AND news_url = ?";

    db.query(
        checkQuery,
        [user_id, news_url],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            // ALREADY EXISTS

            if (result.length > 0) {

                return res.status(400).json({
                    message: "Already bookmarked"
                });

            }

            // INSERT BOOKMARK

            const insertQuery = `
                INSERT INTO bookmarks
                (user_id, title, description, image_url, news_url, category)
                VALUES (?, ?, ?, ?, ?, ?)
            `;

            db.query(
                insertQuery,
                [
                    user_id,
                    title,
                    description,
                    image_url,
                    news_url,
                    category
                ],
                (err, result) => {

                    if (err) {
                        return res.status(500).json(err);
                    }

                    res.status(201).json({
                        message: "Bookmark added successfully",
                        bookmarkId: result.insertId
                    });

                }
            );

        }
    );

});


// CHECK IF ARTICLE IS BOOKMARKED
// IMPORTANT: MUST COME BEFORE /:userId

router.get("/check", (req, res) => {

    const { user_id, news_url } = req.query;

    const query =
        "SELECT * FROM bookmarks WHERE user_id = ? AND news_url = ?";

    db.query(
        query,
        [user_id, news_url],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                bookmarked: result.length > 0,
                bookmark: result[0] || null
            });

        }
    );

});


// GET ALL BOOKMARKS OF USER

router.get("/:userId", (req, res) => {

    const userId = req.params.userId;

    const query =
        "SELECT * FROM bookmarks WHERE user_id = ? ORDER BY bookmarked_at DESC";

    db.query(query, [userId], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result);

    });

});


// DELETE BOOKMARK

router.delete("/delete/:id", (req, res) => {

    const bookmarkId = req.params.id;

    const query =
        "DELETE FROM bookmarks WHERE id = ?";

    db.query(query, [bookmarkId], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: "Bookmark not found"
            });

        }

        res.json({
            message: "Bookmark deleted successfully"
        });

    });

});


// DELETE ALL BOOKMARKS OF USER

router.delete("/clear/:userId", (req, res) => {

    const userId = req.params.userId;

    const query =
        "DELETE FROM bookmarks WHERE user_id = ?";

    db.query(query, [userId], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.affectedRows === 0) {

            return res.status(404).json({
                message: "No bookmarks found"
            });

        }

        res.json({
            message: "All bookmarks cleared"
        });

    });

});


module.exports = router;