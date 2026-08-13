const crypto = require("crypto");

const hashArticle = (url) => {

  return crypto
    .createHash("md5")
    .update(url)
    .digest("hex");

};

module.exports = hashArticle;