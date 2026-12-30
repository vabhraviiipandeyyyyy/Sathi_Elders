import {
  CalendarCheck, PhoneCall, Stethoscope, Utensils, Phone, Mail, MessageCircle,
  ShieldCheck, HeartHandshake, GraduationCap, Users,
} from "lucide-react";
import { site } from "./site";

const links = [
  ["Home", "#home"], ["Services", "#services"], ["Why Us", "#why-us"], ["Contact", "#contact"],
];

const services = [
  { icon: CalendarCheck, title: "Daily Personal Follow-Up at Home", text: "Regular in-person check-ins to ensure comfort, safety, and well-being." },
  { icon: PhoneCall, title: "24×7 On-Call Facility (Helpdesk)", text: "Round-the-clock phone support for emergencies, guidance, and peace of mind." },
  { icon: Stethoscope, title: "Doctor & Nurse at Your Door", text: "Qualified medical professionals and nursing care delivered directly at home." },
  { icon: Utensils, title: "Food as per Special Demand", text: "Customized, nutritious meals prepared according to dietary needs and personal preferences." },
];

const reasons = [
  { icon: ShieldCheck, title: "Trust", text: "A dependable companion your parents can welcome into their home." },
  { icon: HeartHandshake, title: "Empathy", text: "We listen patiently and treat every elder with dignity and respect." },
  { icon: GraduationCap, title: "Trained staff", text: "Care from people prepared for the everyday needs of older adults." },
  { icon: Users, title: "Family peace of mind", text: "Know that someone is looking in on your loved ones, even when you are far away." },
];

const steps = [
  ["Call or message us", "Reach us by phone, WhatsApp or email."],
  ["Tell us about your needs", "Share the elder's daily routine, health concerns and food preferences."],
  ["Agree on a care plan", "Choose the services you need and when you would like to start."],
];

const faqs = [
  ["Can I register on behalf of my parents?", "Yes. Call or WhatsApp us to register yourself or a family member."],
  ["Can I call at night?", "Yes. The on-call helpdesk is available 24×7."],
  ["Can meals follow a special diet?", "Yes. Meals are prepared according to dietary needs and personal preferences."],
  ["What does the service cost?", "Please call or message us to ask about charges for the services you need."],
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-6 py-3">
          <a href="#home" className="text-2xl font-bold text-ink">SATHI Elders</a>
          <nav aria-label="Main" className="order-3 w-full md:order-none md:w-auto">
            <ul className="flex justify-between md:gap-8">
              {links.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="inline-block py-2 font-bold text-ink hover:text-medical">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <a href={site.tel} className="btn-blue">
            <Phone aria-hidden="true" className="h-5 w-5" /> Call Now
          </a>
        </div>
      </header>

      <main>
        <section id="home" className="bg-mist py-16 sm:py-24">
          <div className="wrap grid items-center gap-12 lg:grid-cols-[1.5fr_1fr]">
            <div>
              <h1 className="text-4xl leading-tight sm:text-5xl lg:text-6xl">
                Compassionate Home Care, By Expert &amp; Sensitive Persons
              </h1>
              <p className="mt-6 max-w-xl text-xl">
                SATHI Elders looks after senior citizens in the comfort of their own home, with daily visits, medical care, meals and a helpdesk you can call at any hour.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-blue">
                  <MessageCircle aria-hidden="true" /> Call / WhatsApp to Register
                </a>
                <a href={`mailto:${site.email}`} className="btn-line">
                  <Mail aria-hidden="true" /> Email Us
                </a>
              </div>
            </div>
            <img src="/carer.jpg" width={250} height={250} alt="Cartoon of a smiling carer with her arm around an elderly woman holding a walking stick" className="mx-auto aspect-square w-full max-w-xs rounded-full bg-white object-contain p-2 shadow-lg" />
          </div>
        </section>

        <section id="about" className="py-20">
          <div className="wrap grid items-center gap-12 lg:grid-cols-2">
            <aside className="rounded-2xl bg-medical p-8 text-white">
              <p className="text-7xl font-bold">24×7</p>
              <p className="mt-2 text-xl">Our helpdesk answers day and night.</p>
              <a href={site.tel} className="mt-6 block border-t border-white/40 pt-6 text-3xl font-bold underline-offset-4 hover:underline">
                {site.phoneDisplay}
              </a>
            </aside>
            <div>
              <h2>Care that comes home to you</h2>
              <p className="mt-6">Many elders are most at ease in their own home, surrounded by familiar things. SATHI Elders brings support there, so daily life can carry on comfortably.</p>
              <p className="mt-4">Our care may suit you if:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6">
                <li>Your parents live alone or far from family.</li>
                <li>Someone needs a doctor or nurse but finds travel difficult.</li>
                <li>An elder needs meals prepared to their dietary needs.</li>
                <li>Your family wants a number to call at any hour.</li>
              </ul>
            </div>
          </div>
        </section>

        <section id="services" className="py-20">
          <div className="wrap">
            <h2>Our four core services</h2>
            <ul className="mt-10 grid gap-6 md:grid-cols-2">
              {services.map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-2xl border-2 border-gray-200 p-8">
                  <Icon aria-hidden="true" className="h-12 w-12 text-bright" />
                  <h3 className="mt-5 text-2xl leading-snug">{title}</h3>
                  <p className="mt-3">{text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="why-us" className="bg-mist py-20">
          <div className="wrap">
            <h2>Why choose SATHI Elders</h2>
            <p className="mt-4 max-w-2xl">“Sathi” means companion. That is the care we want every family to feel.</p>
            <ul className="mt-10 grid gap-x-12 gap-y-10 sm:grid-cols-2">
              {reasons.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <Icon aria-hidden="true" className="h-9 w-9 shrink-0 text-medical" />
                  <div>
                    <h3 className="text-xl">{title}</h3>
                    <p className="mt-1">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="how" className="py-20">
          <div className="wrap">
            <h2>How to register</h2>
            <ol className="mt-10 grid gap-6 md:grid-cols-3">
              {steps.map(([title, text], i) => (
                <li key={title} className="border-t-4 border-medical pt-5">
                  <h3 className="text-2xl">{i + 1}. {title}</h3>
                  <p className="mt-2">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="bg-mist py-20">
          <div className="wrap max-w-3xl">
            <h2>Common questions</h2>
            <div className="mt-8 space-y-4">
              {faqs.map(([q, a]) => (
                <details key={q} className="rounded-xl bg-white p-5">
                  <summary className="cursor-pointer text-xl font-bold text-ink">{q}</summary>
                  <p className="mt-3">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="py-20">
          <div className="wrap">
            <h2>Contact and registration</h2>
            <p className="mt-4">Call or message us to register yourself or a family member.</p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl bg-mist p-8">
                <h3 className="text-xl">Call for registration / WhatsApp</h3>
                <a href={site.tel} className="mt-3 block text-3xl font-bold text-medical underline">{site.phoneDisplay}</a>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a href={site.tel} className="btn-blue"><Phone aria-hidden="true" /> Call</a>
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-wa">
                    <MessageCircle aria-hidden="true" /> Chat on WhatsApp
                  </a>
                </div>
              </div>
              <div className="rounded-2xl bg-mist p-8">
                <h3 className="text-xl">Email ID</h3>
                <a href={`mailto:${site.email}`} className="mt-3 block break-all text-2xl font-bold text-medical underline">{site.email}</a>
                <a href={`mailto:${site.email}?subject=Registration%20enquiry`} className="btn-line mt-6">
                  <Mail aria-hidden="true" /> Email Us
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-ink pb-28 pt-12 text-gray-200">
        <div className="wrap">
          <p className="text-2xl font-bold text-white">{site.name}</p>
          <p>{site.tagline}</p>
          <p className="mt-6">
            Phone / WhatsApp: <a href={site.tel} className="underline">{site.phoneDisplay}</a>
          </p>
          <p>Email: <a href={`mailto:${site.email}`} className="break-all underline">{site.email}</a></p>
          <p className="mt-6 text-base">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </footer>

      <a
        href={site.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with SATHI Elders on WhatsApp"
        className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#0B6E4F] text-white shadow-lg ring-2 ring-white"
      >
        <MessageCircle aria-hidden="true" className="h-8 w-8" />
      </a>
    </>
  );
}
