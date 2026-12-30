import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import chat from "./chat";

const app = express();
app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: (process.env.CLIENT_URL || "http://localhost:3000").split(",") }));
app.use(express.json({ limit: "10kb" }));

const Message = mongoose.model("Message", new mongoose.Schema({ name: String, email: String, message: String }, { timestamps: true }));
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5, message: { error: "Too many messages. Try again later." } });
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

app.use("/api/chat", chat);

// Emails each new message to you. The message is already saved, so a mail failure is only logged.
async function notify(name: string, email: string, message: string) {
  const { RESEND_API_KEY, CONTACT_TO } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO) return console.warn("Email not configured; message saved only.");
  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${RESEND_API_KEY}` },
      body: JSON.stringify({ from: "Portfolio <onboarding@resend.dev>", to: CONTACT_TO, reply_to: email, subject: `Portfolio message from ${name.replace(/\s+/g, " ")}`, text: `${message}\n\nFrom: ${name} <${email}>` }),
    });
    if (!r.ok) console.error("Email failed:", r.status, await r.text());
  } catch (e) {
    console.error("Email failed:", e);
  }
}

app.get("/api/health", (_req, res) => res.json({ ok: true }));

// Connect on first use and reuse the connection (works locally and on Vercel).
let db: Promise<unknown> | null = null;
const connectDb = () => (db ??= mongoose.connect(process.env.MONGODB_URI as string).catch((e) => { db = null; throw e; }));

app.post("/api/contact", limiter, async (req, res) => {
  const { name, email, message, website } = req.body ?? {};
  if (website) return res.json({ ok: true }); // honeypot: bots fill this
  if (typeof name !== "string" || !name.trim() || name.length > 80) return res.status(400).json({ error: "Please enter your name." });
  if (typeof email !== "string" || !emailRe.test(email)) return res.status(400).json({ error: "Please enter a valid email." });
  if (typeof message !== "string" || message.trim().length < 10 || message.length > 2000) return res.status(400).json({ error: "Message must be 10 to 2000 characters." });
  try {
    await connectDb();
    await Message.create({ name: name.trim(), email: email.trim(), message: message.trim() });
    await notify(name.trim(), email.trim(), message.trim());
    res.status(201).json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Could not save your message. Please try again." });
  }
});

const PORT = Number(process.env.PORT) || 5000;
app.listen(PORT, () => console.log(`API on ${PORT}`));
connectDb().then(() => console.log("MongoDB connected")).catch(console.error);