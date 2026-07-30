import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("renders the finished Balloran landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Balloran \| Gym, Spa &amp; the Blue Lounge<\/title>/i);
  assert.match(html, /Your Escape,/);
  assert.match(html, /مساحتك للعافية/);
  assert.match(html, /0930 030 197/);
  assert.match(html, /THE BALLORAN JOURNEY/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Building your site/i);
});

test("keeps every branded image available locally", async () => {
  const imageNames = [
    "logo-balloran.jpg",
    "pool-loungers.jpg",
    "pool-overhead.jpg",
    "poolside-arrival.jpg",
    "poolside-lifestyle.jpg",
    "pool-experience.jpg",
    "spa-relaxation.jpg",
    "spa-massage-face.jpg",
    "gym-weight-teal.jpg",
    "gym-dumbbells.jpg",
    "gym-treadmill.jpg",
  ];

  await Promise.all(
    imageNames.map((name) => access(new URL(`../public/balloran/${name}`, import.meta.url))),
  );

  const page = await readFile(new URL("../app/BalloranLanding.tsx", import.meta.url), "utf8");
  assert.match(page, /loading="lazy"/);
  assert.match(page, /IntersectionObserver/);
  assert.doesNotMatch(page, /https?:\/\//);

  await assert.rejects(access(new URL("../app/_sites-preview", root)));
});
