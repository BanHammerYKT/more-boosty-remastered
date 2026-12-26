import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const pkg = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));
const dist = path.join(root, "dist");

if (!existsSync(path.join(dist, "manifest.json"))) {
    console.error("dist/manifest.json not found. Run `npm run build:firefox` first.");
    process.exit(1);
}

const xpi = path.join(root, `more-boosty-remastered-firefox-${pkg.version}.xpi`);

const result = spawnSync(
    "zip",
    ["-q", "-r", "-X", xpi, ".", "-x", "*.map"],
    { cwd: dist, stdio: "inherit" }
);

if (result.status !== 0) {
    process.exit(result.status ?? 1);
}

console.log(`Packed ${path.basename(xpi)}`);