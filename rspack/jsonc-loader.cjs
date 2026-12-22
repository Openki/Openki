// oxlint-disable-next-line typescript/no-require-imports -- CommonJS loader, require is intentional
const { parse } = require("jsonc-parser");

module.exports = function jsoncLoader(source) {
  const json = parse(source);
  return JSON.stringify(json);
};
