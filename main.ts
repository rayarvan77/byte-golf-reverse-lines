const fs = require("node:fs");
const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const answer = text.split("\n").map((line) => [...line].reverse().join("")).join("\n");
fs.writeFileSync("/output/" + file.replace(/\.in$/, ".out"), answer + (text && !text.endsWith("\n") ? "\n" : ""));
