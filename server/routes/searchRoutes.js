const express = require("express");

const router = express.Router();

const db = require("../config/db");


// =========================
// ADD SEARCH HISTORY
// =========================

router.post("/add", (req, res) => {

    const { user_id, keyword } = req.body;

    // CHECK DUPLICATE

    const checkQuery = `
        SELECT *
        FROM search_history
        WHERE user_id = ?
        AND keyword = ?
    `;

    db.query(

        checkQuery,

        [user_id, keyword],

        (err, result) => {

            if (err) {

                return res.status(500).json(err);

            }

            // REMOVE OLD DUPLICATE

            if (result.length > 0) {

                const deleteQuery = `
                    DELETE FROM search_history
                    WHERE user_id = ?
                    AND keyword = ?
                `;

                db.query(
                    deleteQuery,
                    [user_id, keyword]
                );

            }

            // INSERT NEW SEARCH

            const insertQuery = `
                INSERT INTO search_history
                (user_id, keyword)
                VALUES (?, ?)
            `;

            db.query(

                insertQuery,

                [user_id, keyword],

                (err2) => {

                    if (err2) {

                        return res.status(500).json(err2);

                    }

                    res.status(201).json({

                        message:
                            "Search history added"

                    });

                }

            );

        }

    );

});


// =========================
// GET USER SEARCH HISTORY
// =========================

router.get("/:userId", (req, res) => {

    const userId =
        req.params.userId;

    const query = `
        SELECT *
        FROM search_history
        WHERE user_id = ?
        ORDER BY searched_at DESC
        LIMIT 5
    `;

    db.query(

        query,

        [userId],

        (err, result) => {

            if (err) {

                return res.status(500).json(err);

            }

            res.json(result);

        }

    );

});


// =========================
// DELETE SINGLE SEARCH
// =========================

router.delete("/delete/:id", (req, res) => {

    const searchId =
        req.params.id;

    const query = `
        DELETE FROM search_history
        WHERE id = ?
    `;

    db.query(

        query,

        [searchId],

        (err, result) => {

            if (err) {

                return res.status(500).json(err);

            }

            if (
                result.affectedRows === 0
            ) {

                return res.status(404).json({

                    message:
                        "Search history not found"

                });

            }

            res.json({

                message:
                    "Search history deleted"

            });

        }

    );

});


// =========================
// CLEAR ALL HISTORY
// =========================

router.delete("/clear/:userId", (req, res) => {

    const userId =
        req.params.userId;

    const query = `
        DELETE FROM search_history
        WHERE user_id = ?
    `;

    db.query(

        query,

        [userId],

        (err) => {

            if (err) {

                return res.status(500).json(err);

            }

            res.json({

                message:
                    "All search history cleared"

            });

        }

    );

});

module.exports = router;