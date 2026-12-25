import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(new URL("../src/", import.meta.url));
const componentsDir = resolve(src, "components");

function filesIn(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = resolve(directory, entry.name);
    return entry.isDirectory() ? filesIn(path) : [path];
  });
}

const components = filesIn(componentsDir).filter((file) => file.endsWith(".astro"));
// Include showcase helpers. The dynamic catalog loader
// is deliberately not a usage root: a demo alone must not keep dead code alive.
const pending = filesIn(resolve(src, "pages")).filter(
  (file) => file.endsWith(".astro"),
);
const used = new Set();
while (pending.length > 0) {
  const file = pending.pop();
  if (used.has(file)) continue;
  used.add(file);
  assert.ok(existsSync(file), `Missing imported component: ${file}`);
  const source = readFileSync(file, "utf8").replace(
    /import\s+type\s+[\s\S]*?\s+from\s+["'][^"']+["'];?/g,
    "",
  );
  for (const match of source.matchAll(
    /(?:from\s*|import\s*|import\s*\(\s*)["']([^"']+\.astro)["']/g,
  )) {
    if (match[1].startsWith(".")) {
      pending.push(resolve(dirname(file), match[1]));
    }
  }
}

const source = readFileSync(resolve(src, "data/component-catalog.ts"), "utf8");
const entries = [...source.matchAll(
  /slug: "([^"]+)",\s*name: "([^"]+)",\s*file: "([^"]+\.astro)"/g,
)];
const slugs = new Set();
const registered = new Set();
for (const [index, entry] of entries.entries()) {
  const [, slug, name, file] = entry;
  const path = resolve(componentsDir, file);
  assert.ok(!slugs.has(slug), `Duplicate catalog slug: ${slug}`);
  assert.ok(!registered.has(path), `Duplicate catalog component: ${file}`);
  assert.ok(components.includes(path), `Catalog component does not exist: ${file}`);
  const body = source.slice(entry.index, entries[index + 1]?.index);
  assert.match(body, /demos:\s*\[\s*[^\s\]]/, `Missing demo: ${name}`);
  assert.match(body, /usage:\s*`[^`]+`/, `Missing usage example: ${name}`);
  slugs.add(slug);
  registered.add(path);
}
for (const file of components) {
  const name = relative(componentsDir, file);
  assert.ok(used.has(file), `Unused component (showcase demos do not count): ${name}`);
  assert.ok(registered.has(file), `Missing catalog entry and examples: ${name}`);
}
console.log(`Component audit passed: ${components.length} used components, each with catalog demos and usage.`);
