import { useState } from "react";
import { Menu, X, PenTool, MonitorSmartphone, LineChart } from "lucide-react";

const nav = [["Services", "#services"], ["Process", "#process"], ["Work", "#work"]];
const services = [
  [PenTool, "Conversion-focused design", "Clear page structure and calls to action that help visitors decide."],
  [MonitorSmartphone, "Responsive development", "Accessible pages that work well on phones, tablets and desktops."],
  [LineChart, "SEO and analytics", "Help people find the site and measure what they do there."],
];
const steps = [
  ["Discover", "Understand goals and audience."],
  ["Design", "Sketch flows and layouts."],
  ["Build", "Develop and test responsive pages."],
  ["Optimize", "Measure, refine and improve."],
];
const base = "https://www.andersoncollaborative.com/case-studies/";
const work = [
  ["Wingstop", "Paid social for takeout and delivery", "paid-social-advertising-drives-takeout-delivery-orders/"],
  ["Rujo Boots", "Growth marketing for a new boot brand", "growth-marketing-strategy-for-new-cowboy-boot-brand/"],
  ["Typhoon Texas", "Water park marketing strategy", "water-park-marketing-strategy-yields-record-breaking-sales/"],
];
const btn = "inline-block rounded-full px-6 py-3 font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2";
const primary = `${btn} bg-lime-300 text-slate-900 hover:bg-lime-200 focus:ring-lime-400`;

export default function AndersonConcept() {
  const [open, setOpen] = useState(false);
  const links = nav.map(([label, href]) => (
    <a key={href} href={href} onClick={() => setOpen(false)} className="py-2 hover:text-lime-300">{label}</a>
  ));

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <p className="bg-lime-300 px-4 py-2 text-center text-sm">
        Independent concept redesign by Shiva Hoseini. Not affiliated with or commissioned by Anderson Collaborative.
      </p>

      <div className="bg-slate-900 text-white">
        <header className="mx-auto max-w-6xl px-5 py-5">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold">Anderson Collaborative</span>
            <nav className="hidden gap-8 md:flex">{links}</nav>
            <a href="#contact" className={`${primary} hidden md:inline-block`}>Let’s talk</a>
            <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
          {open && <nav className="mt-3 flex flex-col md:hidden">{links}</nav>}
        </header>

        <section className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold leading-tight sm:text-6xl">
              Websites built to move business <span className="text-lime-300">forward.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-slate-300">
              Strategy-led UX, responsive development, SEO and analytics, working together to turn visitors into customers.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className={primary}>Start a project</a>
              <a href="#work" className={`${btn} border border-slate-500 hover:border-white`}>Explore our work</a>
            </div>
          </div>
          <div className="relative pb-8" aria-hidden="true">
            <div className="rounded-xl border-8 border-slate-700 bg-gradient-to-br from-indigo-900 to-slate-800 p-8 h-64">
              <p className="max-w-xs text-2xl font-bold">Innovative digital solutions</p>
              <div className="mt-8 flex items-end gap-2">
                {["h-4", "h-8", "h-10", "h-16", "h-20"].map((h) => <span key={h} className={`${h} w-5 rounded bg-lime-300`} />)}
              </div>
            </div>
            <div className="absolute bottom-0 right-2 h-44 w-24 rounded-2xl border-4 border-slate-600 bg-indigo-950 p-3 text-sm font-bold">
              Innovative digital solutions
            </div>
          </div>
        </section>
      </div>

      <section id="services" className="mx-auto grid max-w-6xl gap-5 px-5 py-16 md:grid-cols-3">
        {services.map(([Icon, title, text]) => (
          <article key={title} className="rounded-2xl border border-slate-200 p-7">
            <Icon className="h-10 w-10 text-indigo-700" />
            <h2 className="mt-5 text-2xl font-bold">{title}</h2>
            <p className="mt-3 text-slate-600">{text}</p>
          </article>
        ))}
      </section>

      <section id="process" className="bg-slate-100 py-16">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-3xl font-bold">A clear process. A focused result.</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            {steps.map(([title, text], i) => (
              <li key={title} className="border-t-2 border-indigo-200 pt-4">
                <span className="text-indigo-700 font-bold">{i + 1}</span>
                <h3 className="mt-2 text-xl font-bold">{title}</h3>
                <p className="mt-1 text-slate-600">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="text-3xl font-bold">Featured work</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {work.map(([name, text, path]) => (
            <a key={name} href={base + path} target="_blank" rel="noreferrer"
              className="flex h-48 flex-col justify-end rounded-2xl bg-gradient-to-br from-indigo-800 to-slate-900 p-6 text-white hover:ring-4 hover:ring-lime-300">
              <span className="text-2xl font-bold">{name}</span>
              <span className="text-slate-300">{text}</span>
            </a>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 pb-16">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-slate-900 p-8 text-white md:flex-row md:items-center">
          <div>
            <h2 className="text-3xl font-bold">Let’s build something great together.</h2>
            <p className="mt-2 text-slate-300">Have a project in mind? We’d love to hear about it.</p>
          </div>
          <a href="https://www.andersoncollaborative.com/contact-us/" target="_blank" rel="noreferrer" className={primary}>
            Get in touch
          </a>
        </div>
      </section>
    </div>
  );
}
