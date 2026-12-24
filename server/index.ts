import { createServer } from "node:http";
import sirv from "sirv";
import { createContactHandler } from "./contact.ts";
import { headers } from "./headers.ts";

const files = sirv("dist", { etag: true });
const contact = createContactHandler(process.env);
const port = Number(process.env.PORT || 3000);

createServer({ requestTimeout: 15_000 }, (req, res) => {
  for (const [name, value] of Object.entries(headers)) res.setHeader(name, value);
  if (req.url === "/api/contact") return contact(req, res);
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  files(req, res);
}).listen(port, process.env.HOST || "127.0.0.1", () => {
  console.log("Portfolio listening on port " + port);
});
