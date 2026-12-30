"use client";
import { useState, FormEvent } from "react";
const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [err, setErr] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch(`${API}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      form.reset(); setState("ok");
    } catch (x) { setErr(x instanceof Error ? x.message : "Something went wrong"); setState("error"); }
  }
  const input = "mt-1.5 w-full rounded-xl border border-line bg-surf px-4 py-3 focus:border-acc";
  return (
    <form onSubmit={submit} className="grid gap-4 max-w-lg">
      <label className="text-sm font-semibold">Your name<input name="name" required maxLength={80} className={input} /></label>
      <label className="text-sm font-semibold">Your email<input name="email" type="email" required className={input} /></label>
      <label className="text-sm font-semibold">Message<textarea name="message" required minLength={10} maxLength={2000} rows={5} className={input} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button disabled={state === "sending"} className="justify-self-start rounded-full bg-acc text-onacc px-7 py-3 font-semibold disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button>
      {state === "ok" && <p role="status" className="text-acc font-semibold">Message sent. I’ll reply soon.</p>}
      {state === "error" && <p role="alert" className="text-red-500">{err}</p>}
    </form>);
}
