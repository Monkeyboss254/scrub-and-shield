"use client";
import { useState } from "react";
const services = [
  {
    number: "01",
    title: "Residential",
    description:
      "Professional home cleaning, deep cleaning, maid services and residential pest control.",
    icon: "⌂",
  },
  {
    number: "02",
    title: "Commercial",
    description:
      "Reliable cleaning and pest-management solutions for offices, retail, hospitality and commercial facilities.",
    icon: "▦",
  },
  {
    number: "03",
    title: "Institutional",
    description:
      "Specialized services for schools, boarding schools, hostels, colleges, healthcare facilities and institutions.",
    icon: "▥",
  },
  {
    number: "04",
    title: "Pest Control",
    description:
      "Professional pest-management solutions for bedbugs, cockroaches, termites, rodents, mosquitoes and more.",
    icon: "◉",
  },
];

const benefits = [
  {
    title: "Professional Service",
    description:
      "We approach every assignment with clear communication, attention to detail and respect for your property.",
  },
  {
    title: "Safety-Conscious",
    description:
      "We take the wellbeing of families, employees, students, guests and pets into consideration when planning services.",
  },
  {
    title: "One Trusted Partner",
    description:
      "Cleaning and pest control under one professional brand means fewer suppliers and simpler service management.",
  },
  {
    title: "Flexible Solutions",
    description:
      "Choose one-time, recurring or ongoing service arrangements based on your needs.",
  },
];

export default function Home() {
    const [submitted, setSubmitted] = useState(false);
  return (
    <main className="min-h-screen bg-[#f5f8f7] text-[#0b1f33]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="/" className="flex items-center gap-3">
<div className="flex h-16 w-16 shrink-0 items-center justify-center">
  <img
    src="/logo/scrub-shield-compact.png"
    alt="Scrub & Shield LLC"
    className="h-16 w-16 object-contain"
  />
</div>
<div className="leading-none">
  <div className="text-lg font-black tracking-tight">
    <span className="text-[#2563eb]">SCRUB</span>{" "}
    <span className="text-[#c0c0c0]">&amp;</span>{" "}
    <span className="text-[#167a5b]">SHIELD</span>{" "}
    <span className="text-[#c0c0c0]">LLC</span>
  </div>

  <div className="mt-1 text-[9px] font-bold uppercase tracking-[0.2em] text-slate-400">
    CLEANING &amp; PEST CONTROL
  </div>
</div>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            <a
              href="#services"
              className="text-sm font-semibold text-slate-700 transition hover:text-[#167a5b]"
            >
              Services
            </a>
            <a
              href="#institutional"
              className="text-sm font-semibold text-slate-700 transition hover:text-[#167a5b]"
            >
              Institutions
            </a>
            <a
              href="#why-us"
              className="text-sm font-semibold text-slate-700 transition hover:text-[#167a5b]"
            >
              Why Us
            </a>
            <a
              href="#contact"
              className="text-sm font-semibold text-slate-700 transition hover:text-[#167a5b]"
            >
              Contact
            </a>

            <a
              href="#quote"
              className="rounded-full bg-[#167a5b] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-emerald-900/10 transition hover:-translate-y-0.5 hover:bg-[#116448]"
            >
              Get a Free Quote
            </a>
          </nav>

          <a
            href="#quote"
            className="rounded-full bg-[#167a5b] px-4 py-2.5 text-xs font-bold text-white lg:hidden"
          >
            Get Quote
          </a>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0b1f33]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#167a5b]/20 blur-3xl" />
        <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-sky-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-slate-200">
              <span className="h-2 w-2 rounded-full bg-[#167a5b]" />
              Scrub &amp; Shield LLC
            </div>

            <h1 className="max-w-4xl text-5xl font-black leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
              Cleaner Spaces.
              <span className="block text-[#c0c0c0]">
                Better Protection.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Professional cleaning and pest-control solutions for homes,
              businesses, schools, boarding facilities, hotels and
              institutions across Kenya.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#quote"
                className="rounded-full bg-[#167a5b] px-7 py-4 text-center text-sm font-black text-white shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:bg-[#1b8d69]"
              >
                Get a Free Quote
              </a>

              <a
                href="tel:+254743990097"
                className="rounded-full border border-white/20 bg-white/5 px-7 py-4 text-center text-sm font-black text-white transition hover:bg-white/10"
              >
                Call +254 743 990 097
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-xs font-bold uppercase tracking-wider text-slate-400">
              <span>Residential</span>
              <span>Commercial</span>
              <span>Institutional</span>
              <span>Pest Control</span>
            </div>
          </div>

          {/* HERO BRAND PANEL */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 shadow-2xl backdrop-blur">
              <div className="rounded-[1.5rem] bg-gradient-to-br from-white to-slate-100 p-8">
<div className="mx-auto flex max-w-[360px] items-center justify-center">
  <img
    src="/logo/scrub-shield-logo.png"
    alt="Scrub & Shield LLC — Professional Cleaning and Pest Control"
    className="h-auto w-full object-contain drop-shadow-2xl"
  />
</div>
                <div className="mt-7 text-center">
                  <div className="text-xl font-black text-[#0b1f33]">
                    CLEANING <span className="text-[#167a5b]">&amp;</span>{" "}
                    PEST CONTROL
                  </div>
                  <div className="mt-2 text-sm font-semibold text-slate-500">
                    Professional solutions across Kenya
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-slate-200 px-5 py-6 sm:grid-cols-4 lg:px-8">
          {[
            ["01", "Residential"],
            ["02", "Commercial"],
            ["03", "Institutional"],
            ["04", "Pest Control"],
          ].map(([number, label]) => (
            <div
              key={number}
              className="flex items-center justify-center gap-3 px-3 py-2"
            >
              <span className="text-xs font-black text-[#167a5b]">
                {number}
              </span>
              <span className="text-xs font-black uppercase tracking-wider text-[#0b1f33]">
                {label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#167a5b]">
            Our Services
          </p>

          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Solutions for Every Environment.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            From family homes to large institutions, Scrub &amp; Shield
            provides professional cleaning and pest-control solutions built
            around the needs of each property.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <a
              href="#quote"
              key={service.number}
              className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-[#167a5b]/30 hover:shadow-xl"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0b1f33] text-2xl font-black text-white">
                  {service.icon}
                </div>

                <span className="text-sm font-black text-slate-300">
                  {service.number}
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-black">{service.title}</h3>

              <p className="mt-3 leading-7 text-slate-600">
                {service.description}
              </p>

              <div className="mt-6 font-black text-[#167a5b]">
                Explore Service <span className="transition group-hover:ml-2">→</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* SCRUB & SHIELD DIFFERENCE */}
      <section className="bg-[#0b1f33]">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#38bdf8]">
                The Scrub &amp; Shield Difference
              </p>

              <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
                One Partner.
                <span className="block text-[#c0c0c0]">
                  Two Essential Services.
                </span>
              </h2>

              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
                Keep your environment clean and protected with a professional
                service partner that understands both sides of the job.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <div className="text-3xl">✦</div>
                <h3 className="mt-5 text-2xl font-black text-white">
                  SCRUB
                </h3>
                <p className="mt-3 leading-7 text-slate-400">
                  Cleaning solutions for homes, workplaces, commercial
                  facilities and institutions.
                </p>
              </div>

              <div className="rounded-3xl border border-[#d62828]/30 bg-white/5 p-7">
                <div className="text-3xl text-[#d62828]">◉</div>
                <h3 className="mt-5 text-2xl font-black text-white">
                  SHIELD
                </h3>
                <p className="mt-3 leading-7 text-slate-400">
                  Pest-management solutions designed to help protect the
                  spaces that matter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why-us" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-[#167a5b]">
            Why Scrub &amp; Shield
          </p>

          <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
            Professional by Design.
          </h2>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit, index) => (
            <div
              key={benefit.title}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#167a5b] text-sm font-black text-white">
                0{index + 1}
              </div>

              <h3 className="mt-6 text-xl font-black">{benefit.title}</h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* INSTITUTIONAL */}
      <section id="institutional" className="bg-white">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] bg-[#167a5b]">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-12 lg:p-16">
                <p className="text-xs font-black uppercase tracking-[0.25em] text-emerald-100">
                  Institutional Services
                </p>

                <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
                  Keeping Schools &amp; Boarding Facilities Clean &amp;
                  Protected.
                </h2>

                <p className="mt-6 leading-8 text-emerald-50">
                  Cleaning and pest-management solutions for classrooms,
                  dormitories, hostels, kitchens, dining halls, washrooms,
                  stores and other shared institutional spaces.
                </p>

                <a
                  href="#quote"
                  className="mt-8 inline-flex rounded-full bg-white px-6 py-3.5 text-sm font-black text-[#0b1f33] transition hover:-translate-y-0.5"
                >
                  Request Institutional Quote
                </a>
              </div>

              <div className="flex min-h-[360px] items-center justify-center bg-[#0b1f33] p-8">
                <div className="grid w-full max-w-sm grid-cols-2 gap-4">
                  {[
                    "Dormitories",
                    "Classrooms",
                    "Dining Halls",
                    "Kitchens",
                    "Hostels",
                    "Washrooms",
                  ].map((item) => (
                    <div
                      key={item}
                      className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center text-sm font-bold text-white"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PEST CONTROL */}
      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-[#d62828] text-2xl font-black text-[#d62828]">
              🪳
            </div>

            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#d62828]">
              Pest Control
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
              Don't Let Pests Take Over Your Space.
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Professional pest-management solutions for homes, businesses
              and institutions.
            </p>

            <a
              href="#quote"
              className="mt-7 inline-flex rounded-full bg-[#d62828] px-6 py-3.5 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-[#b91f1f]"
            >
              Get Pest Control Help
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {[
              "Bedbugs",
              "Cockroaches",
              "Termites",
              "Mosquitoes",
              "Rodents",
              "General Pest Management",
            ].map((pest) => (
              <div
                key={pest}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="mb-4 h-2 w-10 rounded-full bg-[#d62828]" />
                <h3 className="font-black">{pest}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#f5f8f7]">
        <div className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
          <div className="text-center">
            <p className="text-xs font-black uppercase tracking-[0.25em] text-[#167a5b]">
              Simple Process
            </p>

            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">
              How It Works
            </h2>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {[
              ["01", "Request", "Tell us what you need."],
              ["02", "Assess", "We understand your property and requirements."],
              ["03", "Service", "We perform the agreed work."],
              ["04", "Enjoy", "Enjoy a cleaner, better-maintained environment."],
            ].map(([number, title, description]) => (
              <div
                key={number}
                className="relative rounded-3xl bg-white p-7 shadow-sm"
              >
                <span className="text-sm font-black text-[#167a5b]">
                  {number}
                </span>
                <h3 className="mt-5 text-2xl font-black">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE CTA */}
<section id="quote" className="bg-[#0b1f33]">
  <div className="mx-auto max-w-6xl px-5 py-20 lg:px-8">
    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">

      {/* LEFT SIDE */}
      <div>
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#c0c0c0] text-2xl text-[#c0c0c0]">
          🛡
        </div>

        <p className="text-xs font-black uppercase tracking-[0.25em] text-[#38bdf8]">
          Free Quote
        </p>

        <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
          Let's Make Your Space Cleaner &amp; Better Protected.
        </h2>

        <p className="mt-6 leading-8 text-slate-300">
          Tell us what you need and our team will review your request and
          get back to you with the next steps.
        </p>

        <div className="mt-8 space-y-4 text-sm text-slate-300">
          <div className="flex gap-3">
            <span className="text-[#167a5b]">✓</span>
            Residential and commercial services
          </div>

          <div className="flex gap-3">
            <span className="text-[#167a5b]">✓</span>
            Schools, boarding schools and hostels
          </div>

          <div className="flex gap-3">
            <span className="text-[#167a5b]">✓</span>
            Institutions and commercial facilities
          </div>

          <div className="flex gap-3">
            <span className="text-[#167a5b]">✓</span>
            Cleaning, pest control or both
          </div>
        </div>
      </div>

      {/* QUOTE FORM */}
      <div className="rounded-[2rem] bg-white p-6 shadow-2xl sm:p-8">

        <div className="mb-7">
          <h3 className="text-2xl font-black text-[#0b1f33]">
            Request Your Free Quote
          </h3>

          <p className="mt-2 text-sm leading-6 text-slate-500">
            Complete the short form below and tell us how we can help.
          </p>
        </div>

        <form
  className="space-y-5"
  onSubmit={(e) => {
    e.preventDefault();
    setSubmitted(true);
  }}
>

          {/* SERVICE TYPE */}
          <div>
            <label
              htmlFor="service"
              className="mb-2 block text-sm font-black text-[#0b1f33]"
            >
              What service do you need?
            </label>

            <select
              id="service"
              name="service"
              required
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-[#167a5b] focus:ring-2 focus:ring-[#167a5b]/20"
            >
              <option value="">Select a service</option>
              <option value="cleaning">Cleaning</option>
              <option value="pest-control">Pest Control</option>
              <option value="cleaning-and-pest-control">
                Cleaning + Pest Control
              </option>
            </select>
          </div>

          {/* PROPERTY TYPE */}
          <div>
            <label
              htmlFor="property"
              className="mb-2 block text-sm font-black text-[#0b1f33]"
            >
              Property type
            </label>

            <select
              id="property"
              name="property"
              required
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-[#167a5b] focus:ring-2 focus:ring-[#167a5b]/20"
            >
              <option value="">Select property type</option>
              <option value="residential">Residential Home</option>
              <option value="commercial">Commercial / Business</option>
              <option value="school">School / Boarding School / Hostel</option>
              <option value="institution">Institution</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* NAME + PHONE */}
          <div className="grid gap-5 sm:grid-cols-2">

            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-black text-[#0b1f33]"
              >
                Your name
              </label>

              <input
                id="name"
                name="name"
                type="text"
                required
                placeholder="Full name"
                className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#167a5b] focus:ring-2 focus:ring-[#167a5b]/20"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-2 block text-sm font-black text-[#0b1f33]"
              >
                Phone number
              </label>

              <input
                id="phone"
                name="phone"
                type="tel"
                required
                placeholder="+254..."
                className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#167a5b] focus:ring-2 focus:ring-[#167a5b]/20"
              />
            </div>

          </div>

          {/* EMAIL */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-black text-[#0b1f33]"
            >
              Email address
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#167a5b] focus:ring-2 focus:ring-[#167a5b]/20"
            />
          </div>

          {/* LOCATION */}
          <div>
            <label
              htmlFor="location"
              className="mb-2 block text-sm font-black text-[#0b1f33]"
            >
              Location
            </label>

            <input
              id="location"
              name="location"
              type="text"
              required
              placeholder="Town / County / Area"
              className="w-full rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#167a5b] focus:ring-2 focus:ring-[#167a5b]/20"
            />
          </div>

          {/* DETAILS */}
          <div>
            <label
              htmlFor="details"
              className="mb-2 block text-sm font-black text-[#0b1f33]"
            >
              Tell us about the service you need
            </label>

            <textarea
              id="details"
              name="details"
              rows={4}
              required
              placeholder="For example: 3-bedroom home requiring deep cleaning and bedbug treatment..."
              className="w-full resize-none rounded-xl border border-slate-200 px-4 py-3.5 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#167a5b] focus:ring-2 focus:ring-[#167a5b]/20"
            />
          </div>

          {/* SUBMIT */}
          {!submitted ? (
  <button
    type="submit"
    className="w-full rounded-xl bg-[#167a5b] px-6 py-4 text-sm font-black text-white shadow-lg shadow-emerald-900/10 transition hover:bg-[#116448]"
  >
    Request My Free Quote
  </button>
) : (
  <div className="rounded-xl border border-[#167a5b]/20 bg-[#167a5b]/10 px-5 py-5 text-center">
    <div className="text-lg font-black text-[#0b1f33]">
      Quote Request Received!
    </div>

    <p className="mt-2 text-sm leading-6 text-slate-600">
      Thank you for contacting Scrub &amp; Shield LLC. Our team will review
      your request and get back to you shortly.
    </p>

    <button
      type="button"
      onClick={() => setSubmitted(false)}
      className="mt-4 text-sm font-bold text-[#167a5b] hover:underline"
    >
      Submit another request
    </button>
  </div>
)}

          <p className="text-center text-xs leading-5 text-slate-400">
            By submitting this form, you are requesting a quotation.
            Our team will contact you to discuss your requirements.
          </p>

        </form>

      </div>
    </div>
  </div>
</section>
      {/* FOOTER */}
      <footer id="contact" className="bg-[#071522] text-slate-300">
        <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="text-xl font-black text-white">
                SCRUB <span className="text-[#167a5b]">&amp;</span> SHIELD
              </div>

              <p className="mt-4 max-w-xs text-sm leading-6 text-slate-400">
                Professional cleaning and pest-control solutions across
                Kenya.
              </p>

              <p className="mt-5 text-sm font-bold text-[#c0c0c0]">
                Cleaner Spaces. Better Protection.
              </p>
            </div>

            <div>
              <h3 className="font-black text-white">Services</h3>
              <div className="mt-4 space-y-3 text-sm">
                <a className="block hover:text-white" href="#services">
                  Residential
                </a>
                <a className="block hover:text-white" href="#services">
                  Commercial
                </a>
                <a className="block hover:text-white" href="#institutional">
                  Institutional
                </a>
                <a className="block hover:text-white" href="#services">
                  Pest Control
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-black text-white">Company</h3>
              <div className="mt-4 space-y-3 text-sm">
                <a className="block hover:text-white" href="#why-us">
                  About Scrub &amp; Shield
                </a>
                <a className="block hover:text-white" href="#services">
                  Service Areas
                </a>
                <a className="block hover:text-white" href="#quote">
                  Get a Quote
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-black text-white">Contact</h3>
              <div className="mt-4 space-y-3 text-sm">
                <a
                  className="block hover:text-white"
                  href="tel:+254743990097"
                >
                  +254 743 990 097
                </a>
                <a
                  className="block hover:text-white"
                  href="mailto:info@scrubandshield.co.ke"
                >
                  info@scrubandshield.co.ke
                </a>
                <a
                  className="block hover:text-white"
                  href="https://wa.me/254743990097"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-white/10 pt-7 text-xs text-slate-500">
            © 2026 Scrub &amp; Shield LLC. All rights reserved.
          </div>
        </div>
      </footer>

      {/* MOBILE ACTION BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 p-2 shadow-2xl backdrop-blur lg:hidden">
        <div className="mx-auto grid max-w-lg grid-cols-3 gap-2">
          <a
            href="tel:+254743990097"
            className="rounded-xl bg-[#0b1f33] py-3 text-center text-[11px] font-black text-white"
          >
            CALL
          </a>

          <a
            href="https://wa.me/254743990097"
            className="rounded-xl bg-[#167a5b] py-3 text-center text-[11px] font-black text-white"
          >
            WHATSAPP
          </a>

          <a
            href="#quote"
            className="rounded-xl bg-[#d62828] py-3 text-center text-[11px] font-black text-white"
          >
            QUOTE
          </a>
        </div>
      </div>
    </main>
  );
}