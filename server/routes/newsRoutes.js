const express = require("express");

const router = express.Router();

const axios = require("axios");


// =========================
// NEWS API CONFIG
// =========================

const NEWS_API_URL =
    "https://newsapi.org/v2";

const API_KEY =
    process.env.NEWS_API_KEY;


// =========================
// COMMON ERROR HANDLER
// =========================

const handleNewsError = (
    error,
    res
) => {

    console.log(

        "News API Error:",

        error.response?.data ||
        error.message

    );

    // RATE LIMIT

    if (
        error.response?.status === 429
    ) {

        return res.status(429).json({

            status: "error",

            message:
                "News API limit exceeded. Please try again later."

        });

    }

    // INVALID API KEY

    if (
        error.response?.status === 401
    ) {

        return res.status(401).json({

            status: "error",

            message:
                "Invalid News API key."

        });

    }

    // NETWORK ERROR

    if (
        error.code === "ENOTFOUND"
    ) {

        return res.status(500).json({

            status: "error",

            message:
                "Network error while fetching news."

        });

    }

    // GENERAL ERROR

    return res.status(500).json({

        status: "error",

        message:
            "Unable to fetch news right now."

    });

};


// =========================
// CLEAN ARTICLES
// =========================

const cleanArticles = (
    articles
) => {

    return (articles || [])

        // REMOVE INVALID ARTICLES

        .filter(

            (article) =>

                article.title &&

                article.url &&

                article.description

        )

        // FORMAT ARTICLES

        .map((article) => ({

            ...article,

            // FALLBACK IMAGE

            urlToImage:

                article.urlToImage ||

                "https://images.unsplash.com/photo-1504711434969-e33886168f5c"

        }));

};


// =========================
// FETCH NEWS
// =========================

const fetchNews = async (
    endpoint,
    params = {}
) => {

    const response =
        await axios.get(

            `${NEWS_API_URL}/${endpoint}`,

            {

                params: {

                    ...params,

                    apiKey: API_KEY

                }

            }

        );

    return response.data;

};


// =========================
// TOP HEADLINES
// =========================

router.get("/", async (req, res) => {

    try {

        const data =
            await fetchNews(

                "top-headlines",

                {

                    country: "us",

                    language: "en",

                    pageSize: 20

                }

            );

        res.status(200).json({

            status: "success",

            totalResults:
                data.totalResults,

            articles:
                cleanArticles(
                    data.articles
                )

        });

    } catch (error) {

        handleNewsError(
            error,
            res
        );

    }

});


// =========================
// CATEGORY NEWS
// =========================

router.get(
    "/category/:category",

    async (req, res) => {

        try {

            const category =
                req.params.category;

            const data =
                await fetchNews(

                    "top-headlines",

                    {

                        country: "us",

                        language: "en",

                        category,

                        pageSize: 20

                    }

                );

            res.status(200).json({

                status: "success",

                totalResults:
                    data.totalResults,

                articles:
                    cleanArticles(
                        data.articles
                    )

            });

        } catch (error) {

            handleNewsError(
                error,
                res
            );

        }

    }

);


// =========================
// SEARCH NEWS
// =========================

router.get(
    "/search",

    async (req, res) => {

        try {

            const query =
                req.query.q;

            // VALIDATION

            if (

                !query ||

                query.trim() === ""

            ) {

                return res.status(400).json({

                    status: "error",

                    message:
                        "Search query is required."

                });

            }

            const data =
                await fetchNews(

                    "everything",

                    {

                        q: query,

                        language: "en",

                        sortBy: "publishedAt",

                        pageSize: 20

                    }

                );

            res.status(200).json({

                status: "success",

                totalResults:
                    data.totalResults,

                articles:
                    cleanArticles(
                        data.articles
                    )

            });

        } catch (error) {

            handleNewsError(
                error,
                res
            );

        }

    }

);

module.exports = router;