import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { headers } from "../server/headers.ts";

test("Vercel function entry, provider acceptance and deployment headers", async () => {
  const config = JSON.parse(await readFile(new URL("../vercel.json", import.meta.url)));
  assert.deepEqual(Object.fromEntries(config.headers[0].headers.map(h => [h.key, h.value])), headers);
  assert.equal(config.env.NODEJS_HELPERS, "0");
  const network = globalThis.fetch;
  const variables = ["VERCEL", "RESEND_API_KEY", "CONTACT_FROM"];
  const previous = variables.map(name => process.env[name]);
  let calls = 0;
  let server;
  try {
    Object.assign(process.env, { VERCEL: "1", RESEND_API_KEY: "test", CONTACT_FROM: "sender@example.org" });
    globalThis.fetch = async (url, options) => {
      assert.equal(url, "https://api.resend.com/emails");
      assert.deepEqual(JSON.parse(options.body).to, ["parthbansal0769@gmail.com"]);
      calls++;
      return Response.json({ id: "provider-test-receipt" });
    };
    const { default: handler } = await import("../api/contact.ts");
    globalThis.fetch = network;
    server = createServer(handler).listen(0, "127.0.0.1");
    await once(server, "listening");
    const url = "http://127.0.0.1:" + server.address().port + "/api/contact";
    assert.equal((await network(url)).status, 405);
    for (let i = 0; i < 7; i++) {
      const response = await network(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-vercel-forwarded-for": i === 6 ? "192.0.2.2" : "192.0.2.1" },
        body: JSON.stringify({ name: "Visitor", email: "visitor@example.org", subject: "Hello",
          message: "Checking contact delivery.", id: crypto.randomUUID() }),
      });
      assert.equal(response.status, i === 5 ? 429 : 200);
      assert.equal((await response.json()).accepted, i !== 5);
    }
    assert.equal(calls, 6);
  } finally {
    globalThis.fetch = network;
    server?.close();
    for (const [i, name] of variables.entries()) {
      if (previous[i] === undefined) delete process.env[name];
      else process.env[name] = previous[i];
    }
  }
});
