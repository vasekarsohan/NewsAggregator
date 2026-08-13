const axios = require("axios");

const generateArticleInsights = async (
  articleContent
) => {

  const prompt = `
You are an expert news analyst.

Analyze the following news article.

Return ONLY valid JSON.

{
"category": "",
"summary": "",
"keyTakeaways": [],
"importantFacts": []
}

Category Rules:

Choose ONLY ONE category from:

* Politics
* Business
* Technology
* Sports
* Entertainment
* Health
* Science
* World
* General

Summary Rules:

* Summary must be a single string.
* Write 2-3 concise paragraphs.
* Focus on the most important information.
* Do not repeat the headline.

Key Takeaways Rules:

* Return 3-5 takeaways.
* Each takeaway should be a short sentence.
* Focus on the most important points.

Important Facts Rules:

* Return 3-5 facts.
* Facts MUST be complete factual statements.
* Include important people, dates, places, numbers, or events when relevant.
* Do NOT return keywords.
* Do NOT return objects.
* Do NOT return fragments.

Good examples:

[
"The agreement is expected to be signed on Sunday.",
"Pakistan expects the peace deal to be finalized within 24 hours.",
"The conflict began on February 28 following US and Israeli strikes on Iran."
]

Return ONLY valid JSON.

Article:

${articleContent}
`;

  const response = await axios.post(
    "http://localhost:11434/api/generate",
    {
      model: "llama3.1:8b",
      prompt,
      stream: false,
    },
    {
      timeout: 120000,
    }
  );

  let text = response.data.response;

  const start =
    text.indexOf("{");

  const end =
    text.lastIndexOf("}");

  if (
    start !== -1 &&
    end !== -1
  ) {
    text = text.substring(
      start,
      end + 1
    );
  }

  const parsed =
    JSON.parse(text);

  return {
    category:
      parsed.category ||
      "General",

    summary:
      Array.isArray(
        parsed.summary
      )
        ? parsed.summary.join(
          "\n\n"
        )
        : parsed.summary || "",

    keyTakeaways:
      Array.isArray(
        parsed.keyTakeaways
      )
        ? parsed.keyTakeaways
        : [],

    importantFacts:
      Array.isArray(
        parsed.importantFacts
      )
        ? parsed.importantFacts.map(
          (fact) =>
            typeof fact ===
              "string"
              ? fact
              : Object.values(
                fact
              ).join(" ")
        )
        : [],

  };

};

module.exports = {
  generateArticleInsights,
};
