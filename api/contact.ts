import { createContactHandler } from "../server/contact.ts";

// Vercel's Node runtime supplies native HTTP request and response objects.
export default createContactHandler(process.env);
