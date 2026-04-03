const fs = require("fs");
const path = require("path");
const assert = require("assert");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const js = fs.readFileSync(path.join(root, "app.js"), "utf8");

assert(html.includes('id="count"'));
assert(html.includes('id="increment"'));
assert(html.includes('id="decrement"'));
assert(html.includes('id="reset"'));
assert(js.includes("count += 1"));
assert(js.includes("count -= 1"));
assert(js.includes("count = 0"));

console.log("smoke ok");
