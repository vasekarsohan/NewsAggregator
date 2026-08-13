require("dotenv").config();

const express = require("express");
const cors = require("cors");

// =========================
// DATABASE
// =========================

require("./config/db");

// =========================
// APP
// =========================

const app = express();

// =========================
// MIDDLEWARE
// =========================

app.use(cors());

app.use(express.json());

// =========================
// ROUTES
// =========================

// AUTH

app.use(
    "/api/auth",
    require("./routes/authRoutes")
);

// NEWS

app.use(
    "/api/news",
    require("./routes/newsRoutes")
);

// BOOKMARKS

app.use(
    "/api/bookmarks",
    require("./routes/bookmarkRoutes")
);

// WATCHLIST

app.use(
    "/api/watchlist",
    require("./routes/watchlistRoutes")
);

// NOTIFICATIONS

app.use(
    "/api/notifications",
    require("./routes/notificationRoutes")
);

// SEARCH

app.use(
    "/api/search",
    require("./routes/searchRoutes")
);

// AI ARTICLE INSIGHTS

app.use(
    "/api/article-insights",
    require("./routes/articleInsightsRoute")
);


// =========================
// ROOT
// =========================

app.get("/", (req, res) => {

    res.send(
        "AI News Aggregator Backend Running"
    );

});

// =========================
// SERVER
// =========================

const PORT =
    process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );

});
