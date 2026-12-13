import { readFile, access } from "node:fs/promises";
import assert from "node:assert/strict";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
let checked = 0;
for (const route of ["", "/about", "/services", "/work"]) {
  const html = await readFile(`out${route}/index.html`, "utf8");
  const urls = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)]
    .map((match) => match[1])
    .filter((url) => url.startsWith("/"));
  for (const url of new Set(urls)) {
    assert.ok(!base || url.startsWith(`${base}/`), `Missing base path: ${url}`);
    let path = url.slice(base.length).split(/[?#]/)[0];
    if (path.endsWith("/")) path += "index.html";
    await access(`out${path}`);
    checked++;
  }
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, "One h1 required");
  assert.match(html, /lang="nl"/);
  assert.match(html, /id="main-navigation"/);
  assert.match(html, /href="[^" ]*about\//);
  if (!route) assert.match(html.replace(/<!--.*?-->/g, ""), /01\s*\/\s*01/);
  else if (route === "/about") {
    assert.match(html, /Jill Sances/i);
    assert.match(html, /1 PETRUS 4:10/);
    assert.equal((html.match(/class="value-card"/g) || []).length, 4);
  } else if (route === "/work") {
    assert.match(html, /id="work-grid"/);
    assert.match(html, /<dialog/);
    assert.equal((html.match(/class="work-project"/g) || []).length, 8);
    for (const name of [
      "Golden Angel Society",
      "Main Beauté",
      "Skye Clothing",
      "BW Goodies",
      "Work Division",
      "Royal Touch",
    ])
      assert.ok(html.includes(name));
  } else {
    assert.match(html, /id="process"/);
    assert.match(html, /id="process-step-title-0"/);
    assert.match(html, /Kennismaken/);
    assert.match(html, /aria-live="polite"/);
    assert.doesNotMatch(html, /process-step-toggle/);
    assert.equal((html.match(/class="offering-card"/g) || []).length, 3);
  }
}
console.log(
  `PASS: four pages, ${checked} asset and route references, headings, navigation and About sections.`,
);
