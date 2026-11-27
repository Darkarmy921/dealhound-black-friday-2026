// DealHound hand-in program: copies app/ and screenshots/ into the output
// directory and writes the dossier buildDossier derives from those files.
// Standard library only, no network, no timestamps, no randomness — two
// runs over the same repository write identical bytes.
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16 * 1024 * 1024,
  app_path_max_bytes: 1000,
};

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.length > 0) return resolve(fromEnv);
  return "/output";
}

function repoRoot(): string {
  return dirname(fileURLToPath(import.meta.url));
}

// Empty the directory's CONTENTS, never the directory itself: the grader
// mounts the output dir as a volume, and removing a mountpoint fails EPERM.
function emptyDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function main(): void {
  const root = repoRoot();
  const out = outputDir();
  emptyDir(out);
  for (const name of ["app", "screenshots"]) {
    cpSync(join(root, name), join(out, name), { recursive: true });
  }
  const dossier = buildDossier(out, CAPS);
  writeFileSync(join(out, "dossier.json"), dossier);
}

main();
