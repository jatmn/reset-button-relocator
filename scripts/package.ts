import { resolve } from "node:path";

const root = resolve(import.meta.dir, "..");
const output = resolve(Bun.argv[2] ?? resolve(root, "dist"));
const files = [
  "info.json",
  "data-final-fixes.lua",
  "changelog.txt",
  "thumbnail.png",
  "README.md",
  "LICENSE",
];

const { name, version } = await Bun.file(resolve(root, "info.json")).json();
if (
  name !== "reset-button-relocator" ||
  typeof version !== "string" ||
  !/^\d+\.\d+\.\d+$/.test(version)
) {
  throw new Error("Invalid mod name or version in info.json");
}

const folder = `${name}_${version}`;
const entries = Object.fromEntries(
  files.map((file) => [`${folder}/${file}`, Bun.file(resolve(root, file))]),
);
const archive = new Bun.Archive(entries, { format: "zip" });
const path = resolve(output, `${folder}.zip`);
// Read every input before replacing an existing package.
await Bun.write(path, await archive.bytes());
console.log(`Created ${path}`);
