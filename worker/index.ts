// Runs only for /assets/*.mp4 (see run_worker_first in wrangler.jsonc); every other URL
// is served straight from the static files in out/.
//
// Cloudflare's static asset server answers byte-range requests with the whole file,
// and Safari will not play a <video> unless it gets 206 Partial Content back.
// The videos are small (under 3 MB), so slicing the file here is cheap.

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const asset = await env.ASSETS.fetch(request);
    const range = request.headers.get("Range");
    if (!range || asset.status !== 200) return asset;

    // If-Range: only serve a slice if the client's cached copy is still current.
    const ifRange = request.headers.get("If-Range");
    const etag = asset.headers.get("ETag");
    if (ifRange && ifRange !== etag) return asset;

    const body = await asset.arrayBuffer();
    const size = body.byteLength;
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    let start: number;
    let end: number;
    if (!match || (match[1] === "" && match[2] === "")) {
      start = NaN;
      end = NaN;
    } else if (match[1] === "") {
      // "bytes=-500": the last 500 bytes.
      start = Math.max(0, size - Number(match[2]));
      end = size - 1;
    } else {
      start = Number(match[1]);
      end = match[2] === "" ? size - 1 : Math.min(Number(match[2]), size - 1);
    }

    const headers = new Headers(asset.headers);
    headers.set("Accept-Ranges", "bytes");
    if (!(start <= end) || start >= size) {
      headers.set("Content-Range", `bytes */${size}`);
      headers.delete("Content-Length");
      return new Response(null, { status: 416, headers });
    }
    headers.set("Content-Range", `bytes ${start}-${end}/${size}`);
    headers.set("Content-Length", String(end - start + 1));
    return new Response(request.method === "HEAD" ? null : body.slice(start, end + 1), { status: 206, headers });
  },
};
