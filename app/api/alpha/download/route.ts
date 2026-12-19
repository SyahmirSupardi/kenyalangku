import { AwsClient } from "aws4fetch";
import { alphaEnv } from "@/src/lib/alpha/env";
import { noStore, readDownloadToken } from "@/src/lib/alpha/server";

export const dynamic = "force-dynamic";

/* A presigned R2 GET link, valid until the download grant expires (at least
   15 minutes). Returns null when the R2 credentials or object are missing,
   so the caller can fall back to streaming. */
async function directLink(env: CloudflareEnv, key: string, grantExpiresAt: number): Promise<string | null> {
  const accessKeyId = env.R2_ACCESS_KEY_ID;
  const secretAccessKey = env.R2_SECRET_ACCESS_KEY;
  const account = env.R2_ACCOUNT_ID;
  const bucket = env.ALPHA_BUCKET_NAME;
  if (!accessKeyId || !secretAccessKey || !account || !bucket || !env.ALPHA_BUILDS) return null;
  if (!(await env.ALPHA_BUILDS.head(key))) return null;
  const seconds = Math.min(24 * 3600, Math.max(900, Math.floor(grantExpiresAt - Date.now() / 1000)));
  const filename = (key.split("/").pop() ?? key).replace(/"/g, "");
  const url = new URL(`https://${account}.r2.cloudflarestorage.com/${bucket}/${key.split("/").map(encodeURIComponent).join("/")}`);
  url.searchParams.set("X-Amz-Expires", String(seconds));
  url.searchParams.set("response-content-disposition", `attachment; filename="${filename}"`);
  url.searchParams.set(
    "response-content-type",
    filename.endsWith(".apk") ? "application/vnd.android.package-archive" : filename.endsWith(".zip") ? "application/zip" : "application/octet-stream",
  );
  const client = new AwsClient({ accessKeyId, secretAccessKey, service: "s3", region: "auto" });
  const signed = await client.sign(new Request(url, { method: "GET" }), { aws: { signQuery: true } });
  return signed.url;
}

const text = (message: string, status: number) => new Response(message, { status, headers: { ...noStore, "Content-Type": "text/plain; charset=utf-8" } });

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("t") ?? "";
  try {
    const grant = await readDownloadToken(token);
    if (!grant) return text("This download link is not valid. Get a new one from kenyalangku.my/projects/genesis-roulette/download.", 403);
    if (grant.expiresAt * 1000 < Date.now()) return text("This download link has expired. Get a new one from kenyalangku.my/projects/genesis-roulette/download.", 410);

    const { db, env, buildKey } = alphaEnv();
    const claim = await db.prepare("SELECT revoked_at, approved_at FROM alpha_claims WHERE id = ?1").bind(grant.claimId).first<{ revoked_at: string | null; approved_at: string | null }>();
    if (!claim || claim.revoked_at || !claim.approved_at) return text("This redeem code has been cancelled.", 403);
    if (!env.ALPHA_BUILDS) throw new Error("ALPHA_BUILDS binding is missing");

    const key = buildKey(grant.platform);

    // Preferred path: send the tester straight to R2 with a short-lived signed link.
    // Streaming 200-400 MB through the Worker hits its resource limits and cuts
    // downloads off partway; a direct link also lets browsers resume.
    const direct = await directLink(env, key, grant.expiresAt);
    if (direct) {
      if (!request.headers.has("Range")) {
        await db.prepare("UPDATE alpha_claims SET downloads = downloads + 1, last_download_at = datetime('now') WHERE id = ?1").bind(grant.claimId).run();
      }
      return new Response(null, { status: 302, headers: { ...noStore, Location: direct, "X-Robots-Tag": "noindex" } });
    }

    const ranged = request.headers.has("Range");
    let object;
    try {
      object = await env.ALPHA_BUILDS.get(key, ranged ? { range: request.headers } : undefined);
    } catch {
      return new Response(null, { status: 416, headers: noStore });
    }
    if (!object) return text("This build is not available yet. Please try again later.", 404);

    // Count a download once per fresh start, not for every resumed chunk.
    const offset = object.range ? ("suffix" in object.range && object.range.suffix !== undefined ? object.size - object.range.suffix : object.range.offset ?? 0) : 0;
    if (offset === 0) {
      await db.prepare("UPDATE alpha_claims SET downloads = downloads + 1, last_download_at = datetime('now') WHERE id = ?1").bind(grant.claimId).run();
    }

    const filename = key.split("/").pop() ?? key;
    const headers = new Headers({
      ...noStore,
      "Content-Type": filename.endsWith(".apk") ? "application/vnd.android.package-archive" : filename.endsWith(".zip") ? "application/zip" : "application/octet-stream",
      "Content-Disposition": `attachment; filename="${filename.replace(/"/g, "")}"`,
      "Accept-Ranges": "bytes",
      ETag: object.httpEtag,
      "X-Robots-Tag": "noindex",
    });
    if (ranged && object.range) {
      const length = "suffix" in object.range && object.range.suffix !== undefined ? object.range.suffix : object.range.length ?? object.size - offset;
      headers.set("Content-Range", `bytes ${offset}-${offset + length - 1}/${object.size}`);
      headers.set("Content-Length", String(length));
      return new Response(object.body, { status: 206, headers });
    }
    headers.set("Content-Length", String(object.size));
    return new Response(object.body, { status: 200, headers });
  } catch (error) {
    console.error("alpha download failed", error);
    return text("The download is not available right now. Please try again in a moment.", 500);
  }
}
