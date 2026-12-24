// npm run look:build, npm run look:check. A path after the command uses another recipe: build then prints its CSS.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { LOOK_FILES, checkLook, lookCss, serializeLook, validateLook } from "./look.mjs";

const [command, other] = process.argv.slice(2);
const file = (path) => new URL(`../../${path}`, import.meta.url);
const read = (path) => (existsSync(path) ? readFileSync(path, "utf8").replaceAll("\r\n", "\n") : "");
const recipe = read(other ?? file(LOOK_FILES.recipe));

const { ok, errors, look } = validateLook(recipe);
if (!ok) {
  console.error(`The look can't be used:\n  ${errors.join("\n  ")}`);
  process.exit(1);
}

if (command === "build" && other) {
  process.stdout.write(lookCss(look));
} else if (command === "build") {
  writeFileSync(file(LOOK_FILES.recipe), serializeLook(look));
  writeFileSync(file(LOOK_FILES.css), lookCss(look));
  console.log(`Wrote ${LOOK_FILES.recipe} and ${LOOK_FILES.css}`);
} else if (command === "check") {
  const problems = checkLook(look);
  for (const { mode, level, label, detail } of problems) console.log(`${level === "hard" ? "FAILS" : "warning"} (${mode}) ${label}: ${detail}`);
  if (!other && read(file(LOOK_FILES.css)) !== lookCss(look)) {
    console.error(`${LOOK_FILES.css} does not match ${LOOK_FILES.recipe}. Run: npm run look:build`);
    process.exit(1);
  }
  console.log(`The look is valid. ${problems.filter((problem) => problem.level === "hard").length} failing checks, ${problems.filter((problem) => problem.level !== "hard").length} warnings.`);
} else {
  console.error("Use: node src/theme/cli.mjs build|check [recipe.json]");
  process.exit(2);
}
