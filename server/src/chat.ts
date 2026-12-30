import { Router } from "express";
import rateLimit from "express-rate-limit";

const ABOUT = `You are the AI assistant on Abu Sufyan's portfolio website. Answer visitors' questions about him briefly, in the visitor's language.
Use only these facts. If you don't know something, say so and suggest the contact form or dev.abusufyan@gmail.com. Politely refuse unrelated requests.
- BSCS student, University of Mianwali, 7th semester, CGPA 3.56/4. Based in Rawalpindi/Islamabad, Pakistan.
- Web / MERN developer, open to work.
- Skills: HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS, Bootstrap, Node.js, Express.js, MongoDB, MySQL, Python, Git, GitHub, basic Java and C++. Currently learning Agentic AI.
- Experience: 2 months at NHA; 1.5 months at Goodwork Pakistan, a software house in Rawalpindi.
- Projects: Kanban Board, Contact CRUD, Travel Booking Website.
- Languages: Urdu, Punjabi, English.`;

type Msg = { role: "user" | "assistant"; content: string };
const valid = (m: any): m is Msg => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string" && m.content.length <= 1500;

const router = Router();
router.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 20, message: { error: "Too many questions. Try again later." } }));

router.post("/", async (req, res) => {
  const messages: unknown = req.body?.messages;
  if (!Array.isArray(messages) || !messages.length || messages.length > 6 || !messages.every(valid))
    return res.status(400).json({ error: "Please send a shorter question." });
  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.GROQ_API_KEY}` },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
        messages: [{ role: "system", content: ABOUT }, ...messages.map(({ role, content }) => ({ role, content }))],
        max_completion_tokens: 800,
        reasoning_effort: "low",
      }),
    });
    if (!r.ok) throw new Error(`Groq ${r.status}: ${await r.text()}`);
    const data: any = await r.json();
    const reply = data.choices?.[0]?.message?.content;
    if (!reply) throw new Error("Empty reply");
    res.json({ reply });
  } catch (e) {
    console.error(e);
    res.status(502).json({ error: "The assistant is unavailable right now. Please use the contact form." });
  }
});

export default router;
