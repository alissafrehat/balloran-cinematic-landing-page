import { writeFile } from "node:fs/promises";

const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("static-preview", Date.now().toString());
const { default: worker } = await import(workerUrl.href);

const response = await worker.fetch(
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

if (!response.ok) {
  throw new Error(`Static preview render failed with ${response.status}`);
}

const html = (await response.text())
  .replaceAll('href="/assets/', 'href="./assets/')
  .replaceAll('href="/balloran/', 'href="./balloran/')
  .replaceAll('src="/assets/', 'src="./assets/')
  .replaceAll('src="/balloran/', 'src="./balloran/')
  .replaceAll('"/assets/', '"./assets/')
  .replaceAll('"/balloran/', '"./balloran/');

await writeFile(new URL("../dist/client/index.html", import.meta.url), html, "utf8");
console.log("Static preview exported to dist/client/index.html");
