const express = require("express");

const router = express.Router();

const db = require("../config/db");

const hashArticle = require(
"../utils/hashArticle"
);

const {
extractArticleContent,
} = require(
"../services/articleExtractor"
);

const {
generateArticleInsights,
} = require(
"../services/llamaService"
);

router.post(
"/",
async (req, res) => {

try {

  const {
    url,
    title,
    description,
  } = req.body;

  if (!url) {

    return res.status(400).json({
      success: false,
      message:
        "Article URL is required",
    });

  }

  const articleHash =
    hashArticle(url);

  // =====================
  // CHECK CACHE
  // =====================

  const [cached] =
    await db.promise().query(
      `
      SELECT *
      FROM article_insights
      WHERE article_hash = ?
      `,
      [articleHash]
    );

  if (cached.length > 0) {

  console.log("CACHE HIT");

  const row = cached[0];

  console.log(
    "KEY TYPE:",
    typeof row.key_takeaways
  );

  console.log(
    "FACT TYPE:",
    typeof row.important_facts
  );

  return res.json({

    success: true,

    cached: true,

    insights: {

      category:
        row.category,

      summary:
        row.summary,

      keyTakeaways:
        Array.isArray(
          row.key_takeaways
        )
          ? row.key_takeaways
          : JSON.parse(
              row.key_takeaways
            ),

      importantFacts:
        Array.isArray(
          row.important_facts
        )
          ? row.important_facts
          : JSON.parse(
              row.important_facts
            ),

    },

  });
}
  console.log(
    "CACHE MISS"
  );

  // =====================
  // EXTRACT ARTICLE
  // =====================

  const article =
    await extractArticleContent(
      url
    );

  const contentToAnalyze =
    article &&
    article.success &&
    article.content
      ? article.content
      : `${title || ""}

${description || ""}`;

  // =====================
  // GENERATE AI INSIGHTS
  // =====================

  const insights =
    await generateArticleInsights(
      contentToAnalyze
    );

  // =====================
  // SAVE TO CACHE
  // =====================

  await db.promise().query(
    `
    INSERT INTO
    article_insights
    (
      article_hash,
      category,
      summary,
      key_takeaways,
      important_facts
    )
    VALUES (?, ?, ?, ?, ?)
    `,
    [

      articleHash,

      insights.category,

      insights.summary,

      JSON.stringify(
        insights.keyTakeaways
      ),

      JSON.stringify(
        insights.importantFacts
      ),

    ]
  );

  // =====================
  // RESPONSE
  // =====================

  res.json({

    success: true,

    cached: false,

    insights,

  });

} catch (error) {

  console.error(
    "ARTICLE INSIGHTS ERROR:",
    error
  );

  res.status(500).json({

    success: false,

    message:
      "Failed to generate insights",

  });

}

}
);

module.exports = router;
