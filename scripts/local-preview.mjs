import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const clientRoot = path.join(root, "dist", "client");
const workerUrl = new URL("../dist/server/index.js", import.meta.url);
workerUrl.searchParams.set("preview", Date.now().toString());
const { default: worker } = await import(workerUrl.href);

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

function resolveClientFile(pathname) {
  const decoded = decodeURIComponent(pathname).replace(/^\/+/, "");
  const resolved = path.resolve(clientRoot, decoded);
  return resolved.startsWith(`${clientRoot}${path.sep}`) ? resolved : null;
}

async function readClientAsset(pathname) {
  const filePath = resolveClientFile(pathname);
  if (!filePath) return null;

  try {
    const details = await stat(filePath);
    if (!details.isFile()) return null;
    return {
      body: await readFile(filePath),
      headers: {
        "cache-control": "no-cache",
        "content-type": mimeTypes[path.extname(filePath).toLowerCase()] ?? "application/octet-stream",
      },
    };
  } catch {
    return null;
  }
}

async function assetsFetch(request) {
  const asset = await readClientAsset(new URL(request.url).pathname);
  return asset
    ? new Response(asset.body, { status: 200, headers: asset.headers })
    : new Response("Not found", { status: 404 });
}

const server = createServer(async (request, response) => {
  try {
    const origin = `http://${request.headers.host ?? "127.0.0.1:3000"}`;
    const url = new URL(request.url ?? "/", origin);
    const asset = url.pathname !== "/" ? await readClientAsset(url.pathname) : null;

    if (asset) {
      response.writeHead(200, asset.headers);
      response.end(asset.body);
      return;
    }

    const rendered = await worker.fetch(
      new Request(url, { headers: request.headers }),
      { ASSETS: { fetch: assetsFetch } },
      { waitUntil() {}, passThroughOnException() {} },
    );

    response.writeHead(rendered.status, Object.fromEntries(rendered.headers));
    response.end(Buffer.from(await rendered.arrayBuffer()));
  } catch (error) {
    response.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
    response.end(error instanceof Error ? error.message : "Preview server error");
  }
});

const port = Number.parseInt(process.env.BALLORAN_PORT ?? "3000", 10);
server.listen(port, "127.0.0.1", () => {
  console.log(`Balloran preview: http://127.0.0.1:${port}`);
});
