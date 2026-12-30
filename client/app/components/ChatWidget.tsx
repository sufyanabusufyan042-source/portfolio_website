"use client";
import { useState, FormEvent } from "react";
const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
type Msg = { role: "user" | "assistant"; content: string };
export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function ask(q: string) {
    if (!q.trim() || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: q.trim() }];
    setMsgs(next); setText(""); setErr(""); setBusy(true);
    try {
      const res = await fetch(`${API}/api/chat`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: next.slice(-5) }) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMsgs([...next, { role: "assistant", content: String(data.reply).slice(0, 1500) }]);
    } catch (x) {
      setMsgs(msgs); setText(q);
      setErr(x instanceof Error && x.message ? x.message : "Could not reach the assistant.");
    } finally { setBusy(false); }
  }
  const submit = (e: FormEvent) => { e.preventDefault(); ask(text); };
  return (
    <div className="fixed bottom-4 right-4 z-30 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[min(340px,calc(100vw-2rem))] rounded-2xl border-2 border-acc bg-surf p-4 shadow-xl">
          <div className="mb-3 max-h-72 space-y-2 overflow-y-auto text-sm" aria-live="polite">
            {!msgs.length && ["What are his skills?", "Tell me about his projects"].map((q) => (
              <button key={q} onClick={() => ask(q)} className="block rounded-lg border border-line px-3 py-2 text-left hover:border-acc">{q}</button>))}
            {msgs.map((m, i) => <p key={i} className={`whitespace-pre-wrap rounded-xl px-3 py-2 ${m.role === "user" ? "ml-8 bg-acc text-onacc" : "mr-8 bg-bg"}`}>{m.content}</p>)}
            {busy && <p className="text-mute">Thinking…</p>}
            {err && <p role="alert" className="text-red-500">{err}</p>}
          </div>
          <form onSubmit={submit} className="flex gap-2">
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={500} aria-label="Your question" placeholder="Ask about Abu Sufyan" className="min-w-0 flex-1 rounded-lg border border-line bg-bg px-3 py-2 text-sm" />
            <button disabled={busy} className="rounded-lg bg-acc px-4 text-sm font-semibold text-onacc disabled:opacity-60">Send</button>
          </form>
        </div>)}
      <button onClick={() => setOpen(!open)} aria-expanded={open} className="rounded-full bg-acc px-5 py-3 font-semibold text-onacc shadow-lg">{open ? "Close" : "Ask my AI"}</button>
    </div>);
}
