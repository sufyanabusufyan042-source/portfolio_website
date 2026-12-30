import Link from "next/link";
export default function NotFound() {
  return (<main className="min-h-screen grid place-items-center text-center px-6"><div>
    <h1 className="font-display text-7xl text-acc">404</h1>
    <p className="mt-3 text-mute">This page doesn’t exist.</p>
    <Link href="/" className="inline-block mt-6 rounded-full bg-acc text-onacc px-6 py-3 font-semibold">Back to home</Link>
  </div></main>);
}
