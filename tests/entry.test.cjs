const test = require("node:test");
const assert = require("node:assert").strict;
const { execFileSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

test("entry.txt contains one nonempty line of at most 180 characters and a final newline", (t) => {
  const temp = fs.mkdtempSync(path.join(os.tmpdir(), "prediction-"));
  t.after(() => fs.rmSync(temp, { recursive: true, force: true }));
  const dir = path.join(temp, "nested", "output");
  execFileSync(process.execPath, [path.join(__dirname, "..", "main.ts")], {
    env: { ...process.env, OUTPUT_DIR: dir },
    stdio: "inherit",
  });

  const output = fs.readFileSync(path.join(dir, "entry.txt"), "utf8");
  assert.ok(output.endsWith("\n"));
  const line = output.slice(0, -1);
  assert.match(line, /^[^\r\n\u2028\u2029]+$/);
  assert.ok([...line].length <= 180);
});
