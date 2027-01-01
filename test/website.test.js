const test = require("node:test");
const assert = require("node:assert/strict");
const { existsSync, readFileSync } = require("node:fs");
const { join } = require("node:path");
const { local } = require("../app/commands");

const docs = join(__dirname, "../docs");
const page = readFileSync(join(docs, "index.html"), "utf8");
const links = [...page.matchAll(/\s(?:href|src)="([^"]+)"/g)].map(
  (match) => match[1],
);

test("every link inside the website leads somewhere", () => {
  const ids = new Set(
    [...page.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]),
  );
  for (const link of links) {
    if (/^https:/.test(link)) continue;
    const [file, hash] = link.split("#");
    if (file) assert.ok(existsSync(join(docs, file)), link);
    else assert.ok(ids.has(hash), link);
  }
});

test("the sample commands on the website are built in", () => {
  const samples = [...page.matchAll(/data-do="\w+">([^<]+)</g)];
  assert.equal(samples.length, 4);
  for (const [, command] of samples) assert.ok(local(command, "en"), command);
});

test("the website credits Opensky and never offers its downloads as Saydesk", () => {
  assert.match(page, /© 2026 Saad\s+Kamal and Opensky contributors/);
  for (const link of links) assert.doesNotMatch(link, /\/releases/);
  const license = readFileSync(join(docs, "../LICENSE"), "utf8");
  assert.match(license, /Copyright \(c\) 2026 Saad Kamal and Opensky/);
});

test("the website loads nothing from other servers", () => {
  const loaded = [
    ...page.matchAll(
      /<(?:script|img|source|track|link rel="stylesheet")[^>]*\s(?:src|href)="([^"]+)"/g,
    ),
  ].map((match) => match[1]);
  assert.ok(loaded.length > 3);
  for (const file of loaded) assert.doesNotMatch(file, /^(?:https?:)?\/\//);
  for (const file of ["site.css", "site.js"])
    assert.doesNotMatch(
      readFileSync(join(docs, file), "utf8"),
      /https?:|fetch\(|XMLHttpRequest|sendBeacon/,
    );
});
