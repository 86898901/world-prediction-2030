const fs = require("node:fs");
const path = require("node:path");

// The 180-character limit excludes the final newline.
const prediction = "In 2030, your doorbell camera will show you a 15-second ad, then a guy walking away with your package.";

const dir = process.env.OUTPUT_DIR || "/output";
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, "entry.txt"), prediction + "\n");
