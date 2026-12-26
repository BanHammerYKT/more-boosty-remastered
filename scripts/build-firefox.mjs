import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();

const pkg = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"));
const manifest = JSON.parse(
    await readFile(path.join(root, "public/files/manifest.firefox.json"), "utf8")
);

manifest.version = pkg.version;

await writeFile(
    path.join(root, "dist/manifest.json"),
    `${JSON.stringify(manifest, null, 4)}\n`
);

console.log(`Firefox manifest written to dist/manifest.json (v${pkg.version})`);