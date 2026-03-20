const sanitizeHtml = require("sanitize-html");

const cleanString = (value) =>
  typeof value === "string"
    ? sanitizeHtml(value.trim(), {
        allowedTags: [],
        allowedAttributes: {},
      })
    : value;

module.exports = {
  cleanString,
};
