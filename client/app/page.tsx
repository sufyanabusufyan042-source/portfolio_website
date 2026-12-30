import Image from "next/image";
import ThemeToggle from "./components/ThemeToggle";
import Projects from "./components/Projects";
import ContactForm from "./components/ContactForm";
import ChatWidget from "./components/ChatWidget";
import { profile, skills, experience } from "./data";
const nav = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];
const all = Object.values(skills).flat();
const H2 = ({ children }: { children: React.ReactNode }) => <h2 className="font-display text-3xl md:text-4xl mb-10">{children}</h2>;
const Sec = ({ id, children }: { id: string; children: React.ReactNode }) => <section id={id} className="border-t border-line py-20"><div className="mx-auto max-w-5xl px-6">{children}</div></section>;
export default function Home() {
  return (<>
    <header className="sticky top-0 z-20 border-b border-line bg-bg/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-5xl items-center gap-6 px-6">
        <a href="#top" className="mr-auto font-display text-xl font-bold">Abu Sufyan</a>
        {nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`} className="hidden md:block text-sm text-mute hover:text-ink">{n}</a>)}
        <ThemeToggle />
        <details className="relative md:hidden"><summary className="cursor-pointer text-sm">Menu</summary>
          <div className="absolute right-0 mt-3 grid w-40 gap-3 rounded-xl border border-line bg-surf p-4">{nav.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}</div></details>
      </nav>
    </header>
    <main id="top">
      <div className="hero relative isolate flex min-h-[calc(100svh-4rem)] items-end overflow-hidden bg-bg text-ink md:items-center">
        <div className="absolute inset-0 -z-10" aria-hidden="true">
          <Image src="/profile.jpg" alt="" fill sizes="100vw" className="scale-110 object-cover opacity-40 blur-2xl" />
          <div className="hero-photo"><Image src="/profile.jpg" alt="" fill priority sizes="(min-width:768px) 60vw, 100vw" className="object-cover object-top" /></div>
          <div className="hero-shade absolute inset-0" />
        </div>
        <div className="mx-auto w-full max-w-5xl px-6 py-14">
          <div className="rise md:max-w-xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surf px-4 py-1.5 text-sm">
              <span className="relative flex h-2.5 w-2.5"><span className="absolute inset-0 rounded-full bg-acc" style={{ animation: "ping2 1.6s infinite" }} /><span className="relative h-2.5 w-2.5 rounded-full bg-acc" /></span>
              Open to work
            </span>
            <h1 className="mt-6 font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-6xl">I build MERN web apps and I’m learning to make them smarter with AI.</h1>
            <p className="mt-6 max-w-xl text-lg text-mute">Hi, I’m Abu Sufyan, a computer science student and web developer from Pakistan. I work with Next.js, TypeScript, Node.js, MongoDB and Python.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className="rounded-full bg-acc px-6 py-3 font-semibold text-onacc transition hover:-translate-y-0.5">View projects</a>
              <a href="#contact" className="rounded-full border-2 border-acc px-6 py-3 font-semibold transition hover:-translate-y-0.5">Hire me</a>
              <a href="/cv.pdf" download className="rounded-full border border-line bg-surf px-6 py-3 font-semibold transition hover:border-acc">Download CV</a>
            </div>
            <div className="mt-7 flex gap-6 text-sm text-mute">
              <a className="hover:text-acc" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a className="hover:text-acc" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="hover:text-acc" href={`mailto:${profile.email}`}>Email</a>
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-hidden border-y border-line bg-surf py-4" aria-hidden="true">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-xl text-mute">{[...all, ...all].map((s, i) => <span key={i}>{s}</span>)}</div>
      </div>
      <Sec id="about"><H2>About me</H2>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-4 text-mute"><p>I’m a BSCS student at the University of Mianwali, in my 7th semester with a 3.56 CGPA. I like turning ideas into working products, from the interface to the database behind it.</p>
            <p>I’ve worked at a software house and at NHA, and I build side projects to keep learning. Right now I’m studying Agentic AI.</p></div>
          <dl className="space-y-4"><div><dt className="font-bold">Location</dt><dd className="text-mute">{profile.location}</dd></div>
            <div><dt className="font-bold">Goal</dt><dd className="text-mute">A web or MERN developer role</dd></div>
            <div><dt className="font-bold">Languages</dt><dd className="text-mute">Urdu, Punjabi, English</dd></div></dl>
        </div></Sec>
      <Sec id="skills"><H2>Skills</H2>
        {Object.entries(skills).map(([g, list]) => (<div key={g} className="mb-7"><h3 className="mb-3 font-display text-xl">{g}</h3>
          <div className="flex flex-wrap gap-2">{list.map((s) => <span key={s} className="rounded-lg border border-line bg-surf px-4 py-1.5 text-sm">{s}</span>)}</div></div>))}</Sec>
      <Sec id="experience"><H2>Experience</H2>
        <div className="ml-1.5 border-l-2 border-acc pl-6">{experience.map((e) => (<article key={e.org} className="relative mb-8">
          <span className="absolute -left-[33px] top-2 h-3 w-3 rounded-full border-2 border-bg bg-acc2" />
          <h3 className="font-display text-2xl">{e.org}</h3><p className="text-mute">{e.note} · {e.time}</p></article>))}</div></Sec>
      <Sec id="projects"><H2>Projects</H2><Projects /></Sec>
      <Sec id="education"><H2>Education</H2>
        <div className="ml-1.5 border-l-2 border-acc pl-6"><article className="relative"><span className="absolute -left-[33px] top-2 h-3 w-3 rounded-full border-2 border-bg bg-acc2" />
          <h3 className="font-display text-2xl">BS Computer Science</h3><p className="text-mute">University of Mianwali · 7th semester · CGPA 3.56 / 4.00</p></article></div></Sec>
      <Sec id="contact"><H2>Let’s work together</H2>
        <div className="grid gap-10 md:grid-cols-2">
          <div className="space-y-3 text-mute"><p>Have a role or project in mind? Send a message, or reach me here:</p>
            <a className="block font-semibold text-acc" href={`mailto:${profile.email}`}>{profile.email}</a>
            <a className="block font-semibold text-acc" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="block font-semibold text-acc" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a></div>
          <ContactForm />
        </div></Sec>
    </main>
    <footer className="border-t border-line py-8 text-sm text-mute"><div className="mx-auto flex max-w-5xl justify-between px-6"><span>© 2026 Abu Sufyan</span><span>Rawalpindi, Pakistan</span></div></footer>
    <ChatWidget />
  </>);
}
