import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { promisify } from "node:util";

const run = promisify(execFile);
const expected =
  "I left on time, then my neighbour's toddler escaped in a superhero cape and I became the unwilling sidekick in a chase that ended at my own front door.";
const cap = 200;

test("writes the exact entry within the cap", async () => {
  assert.ok([...expected].length <= cap, `${[...expected].length} chars exceeds cap ${cap}`);
  const dir = await mkdtemp(join(tmpdir(), "makefun-entry-"));
  await run(process.execPath, ["main.ts"], {
    cwd: new URL("..", import.meta.url),
    env: { ...process.env, MAKEFUN_OUTPUT_DIR: dir },
  });
  assert.equal(await readFile(join(dir, "entry.txt"), "utf8"), expected);
});
