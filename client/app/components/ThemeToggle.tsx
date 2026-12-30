"use client";
export default function ThemeToggle() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
  };
  return <button onClick={toggle} aria-label="Switch colour theme" className="rounded-full border border-line bg-surf px-4 py-1.5 text-sm hover:border-acc">Theme</button>;
}
