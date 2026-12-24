import type { IncomingMessage, ServerResponse } from "node:http";
import { validateMessage } from "../src/contact.ts";

const recipient = "parthbansal0769@gmail.com";
const maxBytes = 32 * 1024;

export function createContactHandler(env: Record<string, string | undefined>, send = fetch) {
  const key = env.RESEND_API_KEY?.trim();
  const from = env.CONTACT_FROM?.trim();
  // Each warm function instance keeps its own burst counters.
  const attempts = new Map<string, number>();
  let resetAt = 0;

  return async function contact(req: IncomingMessage, res: ServerResponse) {
    function reply(status: number) {
      res.writeHead(status, {
        "Content-Type": "application/json",
        "Cache-Control": "no-store",
      });
      res.end(JSON.stringify({ accepted: status === 200 }));
    }
    if (req.method !== "POST") {
      res.setHeader("Allow", "POST");
      return reply(405);
    }
    if (req.headers["sec-fetch-site"] === "cross-site") return reply(403);
    if (req.headers["content-type"]?.split(";")[0].trim() !== "application/json") return reply(415);
    if (Number(req.headers["content-length"]) > maxBytes) return reply(413);

    let payload;
    try {
      const chunks: Buffer[] = [];
      let size = 0;
      for await (const chunk of req) {
        size += chunk.length;
        if (size > maxBytes) return reply(413);
        chunks.push(chunk);
      }
      payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      return reply(400);
    }
    const result = validateMessage(payload);
    if ("error" in result || payload.website || typeof payload.id !== "string"
      || !/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(payload.id)) {
      return reply(400);
    }
    if (!key || !from) return reply(503);

    const now = Date.now();
    if (now >= resetAt) {
      attempts.clear();
      resetAt = now + 60_000;
    }
    const forwarded = env.VERCEL === "1" && req.headers["x-vercel-forwarded-for"];
    const ip = (typeof forwarded === "string" && forwarded.split(",")[0].trim())
      || req.socket.remoteAddress || "unknown";
    const count = attempts.get(ip) ?? 0;
    if (count >= 5 || attempts.size >= 1000) {
      res.setHeader("Retry-After", Math.ceil((resetAt - now) / 1000));
      return reply(429);
    }
    attempts.set(ip, count + 1);

    const { name, email, subject, message } = result.data;
    try {
      const response = await send("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + key,
          "Content-Type": "application/json",
          "Idempotency-Key": "portfolio/" + payload.id,
        },
        body: JSON.stringify({
          from,
          to: [recipient],
          reply_to: email,
          subject: "[Portfolio] " + subject,
          text: "From: " + name + " <" + email + ">\n\n" + message,
        }),
        signal: AbortSignal.timeout(10_000),
        redirect: "error",
      });
      if (!response.ok) return reply(502);
      const receipt = await response.json();
      if (typeof receipt?.id !== "string" || !receipt.id.trim()) return reply(502);
      return reply(200);
    } catch {
      return reply(502);
    }
  };
}
