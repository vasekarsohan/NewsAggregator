const axios = require("axios");
const { JSDOM } = require("jsdom");
const { Readability } = require("@mozilla/readability");

const extractArticleContent = async (url) => {
  try {

    const response =
      await axios.get(url, {
        timeout: 10000,
        headers: {
          "User-Agent":
            "Mozilla/5.0",
        },
      });

    const dom =
      new JSDOM(response.data);

    const reader =
      new Readability(
        dom.window.document
      );

    const article =
      reader.parse();

    if (!article) {

      return {
        success: false,
        content: null,
      };

    }

    return {
      success: true,
      title: article.title,
      content: article.textContent,
      excerpt: article.excerpt,
      byline: article.byline,
      length:
        article.textContent?.length || 0,
    };

  } catch (error) {

    return {
      success: false,
      content: null,
      error: error.message,
    };

  }
};

module.exports = {
  extractArticleContent,
};