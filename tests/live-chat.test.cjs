const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync(require.resolve("../js/live-chat.js"), "utf8");
const html = fs.readFileSync(require.resolve("../index.html"), "utf8");
const good = "https://tawk.to/chat/01234567890123456789abcd/default";

function run(url, existingApi) {
  const fallback = { hidden: false };
  const scripts = [];
  const window = { Tawk_API: existingApi };
  const document = {
    currentScript: { dataset: { tawkChatUrl: url } },
    querySelector: () => fallback,
    createElement: () => ({
      addEventListener(name, listener) { this[name] = listener; }
    }),
    head: { appendChild(script) { scripts.push(script); } }
  };
  vm.runInNewContext(source, { window, document });
  return { fallback, scripts, window };
}

test("disabled and invalid configuration never loads an external script", () => {
  for (const link of ["", "https://bad.example/chat/01234567890123456789abcd/default",
    "https://tawk.to/chat/invalid/default", good + "?example=1", good + "\nalert()"]) {
    const result = run(link);
    assert.equal(result.scripts.length, 0);
    assert.equal(result.fallback.hidden, false);
  }
});

test("allows only the configured tawk.to widget; FAQ stays until ready", () => {
  const { fallback, scripts, window } = run(good);
  assert.equal(scripts.length, 1);
  assert.equal(scripts[0].src, "https://embed.tawk.to/01234567890123456789abcd/default");
  assert.equal(fallback.hidden, false);
  window.Tawk_API.onLoad();
  assert.equal(fallback.hidden, true);
  scripts[0].error();
  assert.equal(fallback.hidden, false);
});

test("does not load a duplicate widget", () => {
  assert.equal(run(good, {}).scripts.length, 0);
});

test("call and SMS work independently of the optional embed", () => {
  assert.match(html, /href="tel:\+13322561931"/);
  assert.equal((html.match(/href="sms:\+13322561931"/g) || []).length, 2);
  assert.match(html, /src="js\/live-chat\.js" data-tawk-chat-url=""/);
});
