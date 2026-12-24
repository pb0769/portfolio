// Run after npm run build. This exercises the real Node handler and browser
// form with a local stand-in at the outgoing mail boundary. No mail is sent.
import { test } from "node:test";
import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "@playwright/test";
import sirv from "sirv";
import { createContactHandler } from "../server/contact.ts";
import { headers } from "../server/headers.ts";

test("Pit Radio validation, failure, retry, acceptance and throttling", async (t) => {
  const calls = [];
  const fakeSend = async (url, options) => {
    calls.push({ url, body: JSON.parse(options.body), headers: options.headers });
    await delay(400);
    if (calls.length === 1) return Response.json({}, { status: 503 });
    if (calls.length === 2) return Response.json({});
    return Response.json({ id: "test-accepted" });
  };
  const configured = createContactHandler({
    RESEND_API_KEY: "test-only", CONTACT_FROM: "sender@example.org",
  }, fakeSend);
  const unconfigured = createContactHandler({}, fakeSend);
  let handler = unconfigured;
  const files = sirv("dist");
  const server = createServer((req, res) => {
    for (const [k, v] of Object.entries(headers)) res.setHeader(k, v);
    if (req.url === "/api/contact") return handler(req, res);
    files(req, res);
  });
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  t.after(() => server.close());
  const origin = "http://127.0.0.1:" + server.address().port;
  const browser = await chromium.launch({ channel: "chrome", args: ["--no-proxy-server"] });
  t.after(() => browser.close());
  const page = await browser.newPage({ reducedMotion: "reduce", viewport: {width: 390, height: 844} });
  page.setDefaultTimeout(4000);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  const posts = [];
  page.on("request", req => { if (req.method() === "POST") posts.push(req.postDataJSON()); });
  await page.goto(origin);
  const form = page.locator(".pit-form");
  const submit = form.locator("button");
  const fields = form.locator(".pit-field :is(input,textarea)");
  const values = () => fields.evaluateAll(els => els.map(el => el.value));
  const blank = ["", "", "", ""];
  assert.deepEqual(await values(), blank);
  assert.deepEqual(await fields.evaluateAll(els => els.map(el => el.placeholder)),
    ["Your name", "you@email.com", "What's this about?", "Write your message..."]);
  assert.ok(await fields.evaluateAll(els => els.every(el => el.required && el.labels.length === 1)));
  for (const [index, value] of [[0, "  Tester  "], [1, "invalid"], [1, "visitor@example.com"],
    [2, "  Test transmission  "], [3, "   "]]) {
    if (value !== "invalid") {
      await submit.click();
      assert.equal(await fields.nth(index).evaluate(el => el.matches(":invalid")), true);
    }
    await fields.nth(index).fill(value);
  }
  await submit.click();
  await form.getByText("Please enter your message.").waitFor();
  assert.equal(posts.length, 0);
  await fields.nth(3).fill("  Hello\nSecond line  ");
  const original = await values();
  await submit.click();
  await form.getByText(/Messaging is unavailable/).waitFor();
  assert.deepEqual(await values(), original);
  assert.equal(calls.length, 0);
  assert.equal(posts.length, 1);
  handler = configured;

  await submit.click();
  assert.ok(await submit.isDisabled());
  assert.match(await submit.textContent(), /Transmitting/);
  await submit.evaluate(el => { el.click(); el.click(); el.form.requestSubmit(); });
  await form.getByText(/couldn't confirm/).waitFor();
  assert.equal(calls.length, 1);
  assert.equal(posts.length, 2);
  assert.deepEqual(await values(), original);
  assert.ok(await submit.isEnabled());

  await submit.click();
  await form.getByText(/couldn't confirm/).waitFor();
  assert.deepEqual(await values(), original);
  await submit.click();
  await form.getByText("MESSAGE TRANSMITTED SUCCESSFULLY.", {exact: true}).waitFor();
  assert.ok((await form.textContent()).includes("Thanks for reaching out. I'll get back to you soon."));
  assert.deepEqual(await values(), blank);
  assert.equal(calls.length, 3);
  assert.equal(new Set(calls.map(c => c.headers["Idempotency-Key"])).size, 1);
  assert.equal(calls[0].url, "https://api.resend.com/emails");
  assert.deepEqual(calls[0].body, {
    from: "sender@example.org", to: ["parthbansal0769@gmail.com"],
    reply_to: "visitor@example.com", subject: "[Portfolio] Test transmission",
    text: "From: Tester <visitor@example.com>\n\nHello\nSecond line",
  });
  const post = (data) => page.request.post(origin + "/api/contact", {data});
  for (const change of [{subject:" "},{email:"invalid"},{message:" "},{name:""}]) {
    assert.equal((await post({...posts[0], ...change})).status(), 400);
  }
  for (const code of [200, 200, 429]) {
    assert.equal((await post({...posts[0], id: crypto.randomUUID()})).status(), code);
  }
  assert.deepEqual(errors, []);
});
