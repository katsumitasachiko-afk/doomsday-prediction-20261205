import { chmodSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

try {
  const entryPath = fileURLToPath(new URL("./entry.txt", import.meta.url));
  const entryBytes = readFileSync(entryPath);
  const entryText = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(entryBytes);

  if (!entryText.endsWith("\n")) {
    throw new Error("entry.txt must end with exactly one LF");
  }

  const line = entryText.slice(0, -1);
  if (/[\r\n\v\f\u0085\u2028\u2029]/u.test(line)) {
    throw new Error("entry.txt must contain exactly one line");
  }
  const characterCount = Array.from(line).length;
  if (characterCount < 1 || characterCount > 200) {
    throw new Error("entry.txt must contain 1 to 200 characters");
  }
  if (!/\S/u.test(line)) {
    throw new Error("entry.txt must not be whitespace-only");
  }

  const configuredOutputDir = process.env.MAKEFUN_OUTPUT_DIR;
  const outputDir = configuredOutputDir === undefined
    ? join(dirname(entryPath), "output")
    : resolve(configuredOutputDir);

  if (configuredOutputDir === undefined) {
    mkdirSync(outputDir, { recursive: true });
  } else if (!statSync(outputDir).isDirectory()) {
    throw new Error("MAKEFUN_OUTPUT_DIR must name an existing directory");
  }

  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, entryBytes);
  chmodSync(outputPath, 0o644);
  process.stdout.write(entryBytes);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`entry writer: ${message}`);
  process.exitCode = 1;
}
