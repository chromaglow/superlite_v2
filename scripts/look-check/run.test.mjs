// Where the baseline is read from and written to.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { join, resolve } from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { HERE } from "./run.mjs";

const baselineWith = (value) => {
  const env = { ...process.env };
  delete env.LOOK_BASELINE;
  if (value !== undefined) env.LOOK_BASELINE = value;
  const code = `import(${JSON.stringify(pathToFileURL(join(HERE, "run.mjs")).href)}).then((m) => process.stdout.write(m.BASELINE))`;
  return execFileSync(process.execPath, ["-e", code], { env, encoding: "utf8", windowsHide: true });
};

test("the baseline folder is baseline/ next to the scripts", () => {
  assert.equal(baselineWith(), join(HERE, "baseline"));
});

test("LOOK_BASELINE names another baseline folder", () => {
  assert.equal(baselineWith("reports/second"), resolve("reports/second"));
});
