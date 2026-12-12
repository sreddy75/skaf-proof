import fs from "node:fs";
const src = fs.readFileSync("src/greet.ts", "utf8");
if (!/export function greet/.test(src)) { console.error("missing greet"); process.exit(1); }
if (!/return `Hello, \$\{name\}!`/.test(src)) { console.error("greet body wrong"); process.exit(1); }
console.log("verify: greet ok");
