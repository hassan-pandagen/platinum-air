import Image from "next/image";
import {
  Phone,
  Snowflake,
  Flame,
  Wind,
  Wrench,
  ShieldCheck,
  Clock,
  MapPin,
  BadgePercent,
  Star,
  CheckCircle2,
  ArrowRight,
  Plus,
  PhoneCall,
  ClipboardCheck,
  Truck,
  Sparkles,
  Thermometer,
  CircleDollarSign,
} from "lucide-react";

const SERVICE_AREA_ZIPS = [
  "31308 Ellabell",
  "31321 Pembroke",
  "31302 Bloomingdale",
  "31405 Savannah",
  "31322 Pooler",
  "31407 Port Wentworth",
  "31329 Richmond Hill",
  "31324 Richmond Hill",
  "30415 Statesboro",
  "30458 Statesboro",
  "31419 Savannah",
];

const BRANDS = [
  { name: "CARRIER", style: "tracking-[0.3em] font-black" },
  { name: "Trane", style: "font-serif italic text-3xl" },
  { name: "LENNOX", style: "tracking-[0.2em] font-bold" },
  { name: "Rheem", style: "font-black italic tracking-tight" },
  { name: "GOODMAN", style: "tracking-wider font-semibold" },
  { name: "BRYANT", style: "font-serif tracking-widest" },
  { name: "York", style: "font-black text-3xl tracking-tight" },
  { name: "AMERICAN STANDARD", style: "tracking-[0.15em] font-bold text-sm" },
  { name: "MITSUBISHI", style: "tracking-widest font-medium" },
  { name: "DAIKIN", style: "font-black tracking-[0.25em]" },
];

const FAQS = [
  {
    q: "How fast can you respond to an HVAC emergency?",
    a: "Our 24/7 dispatch answers in under 2 minutes. For no-cool and no-heat emergencies in Bryan, Chatham, and Bulloch counties, a technician is typically on your property within 2–4 hours — often same-day.",
  },
  {
    q: "Do you service every major HVAC brand?",
    a: "Yes. We service and install Carrier, Trane, Lennox, Rheem, Goodman, Bryant, York, American Standard, Mitsubishi, Daikin, and more — residential and light commercial. If you have it, we can work on it.",
  },
  {
    q: "What does a diagnostic visit cost?",
    a: "Our standard diagnostic fee is $89, waived when you approve the repair. You'll always receive a flat-rate written quote before any work begins. No surprise charges — ever.",
  },
  {
    q: "Are you licensed and insured?",
    a: "Fully licensed in Georgia and carrying $1M general liability plus workers' compensation. Certificates available on request before your appointment.",
  },
  {
    q: "Do you offer financing on new installations?",
    a: "Yes — approved financing with zero-down options on qualified full-system installs. We partner with Synchrony and GreenSky so most homeowners get same-day approval.",
  },
  {
    q: "How does the Community Hero discount work?",
    a: "Military, veterans, first responders, teachers, and healthcare workers receive an automatic 10% discount on any repair or service — just mention it when you book. ID verification at the appointment.",
  },
];

export default function PlatinumAirRepair() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans selection:bg-sky-500 selection:text-white">
      {/* --- TOP ALERT BAR --- */}
      <div className="bg-slate-900 text-white py-2 px-4 sm:px-6 lg:px-8 text-xs sm:text-sm font-medium flex flex-col sm:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-orange-400 font-bold tracking-wider">
            <span className="relative flex h-2 w-2">
              <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-400"></span>
            </span>
            24/7 EMERGENCY DISPATCH · OPEN NOW
          </span>
          <span className="hidden md:inline-block text-slate-700">|</span>
          <span className="hidden md:flex items-center gap-1.5 text-slate-300">
            <MapPin size={14} /> Bryan · Chatham · Bulloch Counties
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:flex items-center gap-1.5 text-emerald-400 font-semibold">
            <BadgePercent size={16} /> 10% off for Military, First Responders &
            Teachers
          </span>
        </div>
      </div>

      {/* --- STICKY NAVBAR --- */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-blue-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-sky-500/30">
              <Snowflake size={24} />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-tight text-slate-900 leading-none uppercase">
                Platinum Air
              </span>
              <span className="text-[10px] font-bold text-sky-600 uppercase tracking-widest mt-1">
                Repair LLC · Est. Ellabell, GA
              </span>
            </div>
          </div>

          <nav className="hidden lg:flex items-center gap-8 text-sm font-bold uppercase tracking-widest text-slate-600">
            <a href="#services" className="hover:text-sky-600 transition-colors">Services</a>
            <a href="#process" className="hover:text-sky-600 transition-colors">Process</a>
            <a href="#service-area" className="hover:text-sky-600 transition-colors">Service Area</a>
            <a href="#discounts" className="hover:text-sky-600 transition-colors">Heroes</a>
            <a href="#faq" className="hover:text-sky-600 transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-4">
            <a href="tel:9129800066" className="hidden md:flex flex-col text-right group cursor-pointer">
              <span className="text-[10px] text-slate-500 uppercase tracking-widest group-hover:text-sky-600 transition-colors">
                Dispatch · Answers in &lt; 2 min
              </span>
              <span className="font-black text-lg text-slate-900 group-hover:text-sky-600 transition-colors">
                (912) 980-0066
              </span>
            </a>
            <button className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-3 rounded-full font-bold text-sm uppercase tracking-wider shadow-lg shadow-sky-500/20 transition-all hover:-translate-y-0.5">
              Book Online
            </button>
          </div>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section className="relative bg-white overflow-hidden">
        {/* Soft gradient mesh background */}
        <div className="absolute inset-0 opacity-60 pointer-events-none" aria-hidden>
          <div className="absolute -top-40 -left-40 w-[520px] h-[520px] bg-sky-200/40 rounded-full blur-3xl"></div>
          <div className="absolute top-40 -right-20 w-[420px] h-[420px] bg-orange-200/40 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center pt-16 pb-20 relative">
          {/* Left Text */}
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 bg-white text-sky-700 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest mb-6 border border-sky-100 shadow-sm">
              <ShieldCheck size={16} /> Family-Owned · 25+ Years HVAC
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-[5.25rem] font-black text-slate-900 leading-[1.02] mb-6 tracking-[-0.02em] text-balance">
              Restore <span className="font-serif italic font-normal text-slate-700">your</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-blue-600 to-blue-700">
                comfort,
              </span>{" "}
              <span className="font-serif italic font-normal text-orange-500">fast.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed font-medium text-balance max-w-lg">
              Honest, lasting heating and cooling repairs for Southeast Georgia.
              Same-day service, upfront pricing, zero BS — from the family that
              actually picks up the phone.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="group bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-full font-bold text-lg shadow-xl shadow-slate-900/20 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
                Schedule Repair
                <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
              </button>
              <a
                href="tel:9129800066"
                className="bg-white hover:bg-slate-50 border-2 border-slate-200 text-slate-900 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2"
              >
                <Phone size={20} className="fill-sky-500 text-sky-500" />
                (912) 980-0066
              </a>
            </div>

            {/* Micro-Trust Signals */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-10 pt-10 border-t border-slate-100">
              <div className="flex items-center gap-1 text-sm font-bold text-slate-700">
                <Star size={16} className="fill-orange-400 text-orange-400" />
                5.0 Rated · 200+ Reviews
              </div>
              <div className="flex items-center gap-1 text-sm font-bold text-slate-700">
                <CheckCircle2 size={16} className="text-emerald-500" />
                Licensed & Insured
              </div>
              <div className="flex items-center gap-1 text-sm font-bold text-slate-700">
                <CheckCircle2 size={16} className="text-emerald-500" />
                All Major Brands
              </div>
              <div className="flex items-center gap-1 text-sm font-bold text-slate-700">
                <CheckCircle2 size={16} className="text-emerald-500" />
                Upfront Pricing
              </div>
            </div>
          </div>

          {/* Right Image Container */}
          <div className="relative h-[620px] w-full hidden lg:block">
            <div className="relative h-full w-full rounded-[2.5rem] overflow-hidden shadow-2xl shadow-sky-900/10">
              <Image
                src="/images/hvac-hero.jpg"
                alt="Platinum Air Repair technician"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent"></div>
            </div>

            {/* Response-time floating card */}
            <div className="absolute -top-4 -right-4 bg-white p-4 rounded-2xl shadow-2xl border border-slate-100 flex items-center gap-3 animate-fade-in-up">
              <div className="relative flex h-3 w-3">
                <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-widest">
                  Dispatch Live
                </p>
                <p className="text-sm font-black text-slate-900 leading-tight">
                  Next slot today
                </p>
              </div>
            </div>

            {/* Glassmorphism Floating Badge */}
            <div className="absolute bottom-10 -left-6 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-white flex items-center gap-4 animate-fade-in-up">
              <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                <Flame size={28} />
              </div>
              <div>
                <p className="font-black text-slate-900 text-lg">Heating & A/C</p>
                <p className="text-sm font-bold text-slate-500">Same-Day Service</p>
              </div>
            </div>

            {/* Temperature/thermometer card */}
            <div className="absolute top-10 left-6 bg-slate-900 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3 animate-fade-in-up">
              <Thermometer size={22} className="text-sky-400" />
              <div>
                <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                  Ellabell · Now
                </p>
                <p className="text-sm font-black leading-tight">
                  We keep you at 72°
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* --- BRAND TRUST STRIP --- */}
        <div className="border-y border-slate-100 bg-slate-50/50 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-10">
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest shrink-0">
              We service every <br className="hidden md:block" />
              major brand
            </p>
            <div className="relative overflow-hidden flex-1 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
              <div className="flex gap-14 animate-marquee w-max">
                {[...BRANDS, ...BRANDS].map((b, i) => (
                  <span
                    key={i}
                    className={`text-slate-400 hover:text-slate-700 transition-colors text-2xl whitespace-nowrap ${b.style}`}
                  >
                    {b.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SERVICES BENTO GRID --- */}
      <section id="services" className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sky-600 font-bold tracking-widest uppercase text-sm mb-3">
                What We Do / Services
              </h2>
              <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-[-0.02em]">
                Complete climate solutions,{" "}
                <span className="font-serif italic font-normal text-slate-600">
                  priced honestly.
                </span>
              </h3>
            </div>
            <a
              href="tel:9129800066"
              className="hidden md:inline-flex items-center gap-2 font-bold text-sm text-slate-700 hover:text-sky-600 border-b-2 border-slate-300 hover:border-sky-500 pb-1 transition-colors"
            >
              Not sure which service? Call us <ArrowRight size={16} />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Bento 1: AC Repair (Spans 2 columns) */}
            <div className="md:col-span-2 relative rounded-[2rem] overflow-hidden group bg-slate-900 cursor-pointer shadow-lg min-h-[380px]">
              <Image
                src="/images/thermostat-smart.jpg"
                alt="A/C Repair"
                fill
                className="object-cover opacity-50 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-900 via-slate-900/60 to-transparent"></div>
              <div className="absolute top-6 right-6 bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full">
                Most Requested
              </div>
              <div className="absolute bottom-0 left-0 p-8 md:p-10 w-full">
                <div className="w-12 h-12 bg-sky-500 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg">
                  <Snowflake size={24} />
                </div>
                <h4 className="text-3xl font-black text-white mb-3">
                  A/C Repair & Installation
                </h4>
                <p className="text-slate-300 font-medium max-w-md mb-5">
                  Beat the Georgia heat with rapid diagnostics, filter cleaning,
                  capacitor & coil replacement, and full system installs.
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {["Diagnostics", "Capacitors", "Refrigerant", "New Systems", "Thermostats"].map((t) => (
                    <span
                      key={t}
                      className="text-xs font-bold text-white/80 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-xs font-bold text-sky-300 uppercase tracking-widest">
                  Diagnostic from <span className="text-white text-sm">$89</span> · waived on repair
                </p>
              </div>
            </div>

            {/* Bento 2: Heating */}
            <div className="relative rounded-[2rem] overflow-hidden group bg-gradient-to-br from-orange-50 to-amber-50 cursor-pointer border border-orange-100/80 shadow-lg hover:shadow-xl transition-all p-8 flex flex-col min-h-[380px]">
              <div className="w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg shadow-orange-500/20">
                <Flame size={24} />
              </div>
              <h4 className="text-2xl font-black text-slate-900 mb-3">
                Heating Systems
              </h4>
              <p className="text-slate-600 font-medium text-sm mb-5 leading-relaxed">
                Furnace repair, heat pump installs, and pre-winter tune-ups so
                the cold snap never catches you off guard.
              </p>
              <ul className="space-y-2.5 mb-6 mt-auto">
                {["Gas & electric furnace repair", "Heat pump install + swap", "Ignition & thermostat fixes"].map(
                  (t) => (
                    <li key={t} className="flex items-start gap-2 text-sm font-semibold text-slate-700">
                      <CheckCircle2 size={16} className="text-orange-500 mt-0.5 shrink-0" />
                      {t}
                    </li>
                  )
                )}
              </ul>
              <p className="text-xs font-bold text-orange-700 uppercase tracking-widest border-t border-orange-200/60 pt-4">
                Tune-ups from <span className="text-slate-900 text-sm">$129</span>
              </p>
            </div>

            {/* Bento 3: Duct Cleaning */}
            <div className="relative rounded-[2rem] overflow-hidden group bg-white cursor-pointer border border-slate-200 shadow-lg hover:shadow-xl transition-all p-8 flex flex-col min-h-[380px]">
              <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg">
                <Wind size={24} />
              </div>
              <h4 className="text-2xl font-black text-slate-900 mb-3">
                Duct & Air Quality
              </h4>
              <p className="text-slate-600 font-medium text-sm mb-5 leading-relaxed">
                Cleaner air, lower bills. Professional inspection, sealing, and
                cleaning to boost efficiency and indoor air quality.
              </p>
              <ul className="space-y-2.5 mb-6 mt-auto">
                {["Full duct cleaning & sanitize", "Leak sealing (save 15-25%)", "HEPA filter upgrades"].map((t) => (
                  <li key={t} className="flex items-start gap-2 text-sm font-semibold text-slate-700">
                    <CheckCircle2 size={16} className="text-sky-500 mt-0.5 shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="text-xs font-bold text-sky-700 uppercase tracking-widest border-t border-slate-100 pt-4">
                Avg. home from <span className="text-slate-900 text-sm">$349</span>
              </p>
            </div>

            {/* Bento 4: Water Heaters (Spans 2 columns) */}
            <div className="md:col-span-2 relative rounded-[2rem] overflow-hidden group bg-gradient-to-br from-sky-50 to-white cursor-pointer border border-sky-100 shadow-lg hover:shadow-xl transition-all flex items-center min-h-[380px]">
              <div className="p-8 md:p-10 w-full md:w-1/2 relative z-10">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-sky-600 mb-6 shadow-sm border border-sky-100">
                  <Wrench size={24} />
                </div>
                <h4 className="text-3xl font-black text-slate-900 mb-3">
                  Water Heaters
                </h4>
                <p className="text-slate-600 font-medium mb-5">
                  Cold shower? We handle repair, replacement, and tankless
                  conversions — most jobs complete same day.
                </p>
                <ul className="space-y-2 mb-5">
                  {["Same-day replacements", "Tankless conversion specialists", "Gas, electric & hybrid"].map(
                    (t) => (
                      <li key={t} className="flex items-start gap-2 text-sm font-semibold text-slate-700">
                        <CheckCircle2 size={16} className="text-emerald-500 mt-0.5 shrink-0" />
                        {t}
                      </li>
                    )
                  )}
                </ul>
                <p className="text-xs font-bold text-sky-700 uppercase tracking-widest">
                  Replacements from <span className="text-slate-900 text-sm">$899</span>
                </p>
              </div>
              <div className="absolute right-0 top-0 w-1/2 h-full hidden md:block">
                <Image
                  src="/images/duct-work.jpg"
                  alt="Maintenance"
                  fill
                  className="object-cover opacity-90 rounded-l-[4rem] border-l-8 border-white group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>

          {/* Secondary service row */}
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            <div className="bg-slate-900 text-white rounded-[2rem] p-8 relative overflow-hidden group">
              <div className="relative z-10">
                <div className="flex items-center gap-2 text-xs font-black text-orange-400 uppercase tracking-widest mb-4">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-400"></span>
                  </span>
                  Open Now
                </div>
                <h4 className="text-2xl font-black mb-2">24/7 Emergency Repair</h4>
                <p className="text-slate-300 text-sm font-medium">
                  No cool. No heat. No hot water. We answer, we dispatch, we fix —
                  every day of the year, including holidays.
                </p>
              </div>
              <Clock size={180} className="absolute -bottom-10 -right-10 text-white/5 group-hover:text-white/10 transition-colors" />
            </div>

            <div className="bg-white rounded-[2rem] p-8 border border-slate-200 relative overflow-hidden group">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white mb-6 shadow-lg shadow-emerald-500/20">
                <Sparkles size={22} />
              </div>
              <h4 className="text-2xl font-black text-slate-900 mb-2">
                Comfort Club Membership
              </h4>
              <p className="text-slate-600 text-sm font-medium mb-4">
                Two tune-ups a year, priority dispatch, 15% off repairs, and
                zero diagnostic fees.
              </p>
              <p className="text-xs font-bold text-emerald-700 uppercase tracking-widest">
                From <span className="text-slate-900 text-sm">$14.99/mo</span>
              </p>
            </div>

            <div className="bg-gradient-to-br from-sky-500 to-blue-700 text-white rounded-[2rem] p-8 relative overflow-hidden group">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-white mb-6">
                <CircleDollarSign size={22} />
              </div>
              <h4 className="text-2xl font-black mb-2">0% Financing Available</h4>
              <p className="text-sky-100 text-sm font-medium mb-4">
                Same-day approval on qualified installs. Zero-down options
                through Synchrony & GreenSky.
              </p>
              <a href="tel:9129800066" className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest underline underline-offset-4">
                Ask about terms <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* --- HOW WE WORK / PROCESS --- */}
      <section id="process" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-sky-600 font-bold tracking-widest uppercase text-sm mb-3">
              Our Process
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-[-0.02em]">
              Four steps.{" "}
              <span className="font-serif italic font-normal text-slate-600">
                No runaround.
              </span>
            </h3>
          </div>

          <div className="grid md:grid-cols-4 gap-6 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-sky-200 via-slate-200 to-orange-200"></div>

            {[
              {
                n: "01",
                icon: <PhoneCall size={22} />,
                t: "Call or Book",
                d: "Dispatch answers live — 24/7, under 2 minutes — or book your slot online in 60 seconds.",
                color: "bg-sky-500 shadow-sky-500/30",
              },
              {
                n: "02",
                icon: <Truck size={22} />,
                t: "Fast Dispatch",
                d: "We arrive in the 2-hour window we promised. No half-day vague guesses — you get a live tech ETA.",
                color: "bg-blue-600 shadow-blue-600/30",
              },
              {
                n: "03",
                icon: <ClipboardCheck size={22} />,
                t: "Honest Diagnosis",
                d: "Clear explanation of what's wrong and a flat-rate written quote before any work begins.",
                color: "bg-slate-900 shadow-slate-900/30",
              },
              {
                n: "04",
                icon: <ShieldCheck size={22} />,
                t: "Lasting Repair",
                d: "Quality parts, 1-year workmanship warranty, and a follow-up call to make sure it stays fixed.",
                color: "bg-orange-500 shadow-orange-500/30",
              },
            ].map((step) => (
              <div
                key={step.n}
                className="relative bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-14 h-14 ${step.color} text-white rounded-2xl flex items-center justify-center shadow-lg relative z-10`}>
                    {step.icon}
                  </div>
                  <span className="font-serif text-5xl italic text-slate-200 leading-none">
                    {step.n}
                  </span>
                </div>
                <h4 className="text-xl font-black text-slate-900 mb-2">{step.t}</h4>
                <p className="text-slate-600 font-medium text-sm leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICE AREA + MAP --- */}
      <section id="service-area" className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-sky-600 font-bold tracking-widest uppercase text-sm mb-3">
              Service Area
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-[-0.02em] mb-6">
              Proudly rooted in{" "}
              <span className="font-serif italic font-normal text-sky-600">
                Ellabell,
              </span>
              <br />
              serving Southeast Georgia.
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium max-w-lg">
              We live here. Our kids go to school here. When we say we'll be
              there fast, we mean it — because we're probably 15 minutes down
              the road.
            </p>

            {/* Counties list */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              {["Bryan County", "Chatham County", "Bulloch County"].map((c) => (
                <div
                  key={c}
                  className="bg-white border border-slate-200 rounded-2xl p-4 text-center shadow-sm"
                >
                  <MapPin size={18} className="text-sky-500 mx-auto mb-2" />
                  <p className="font-black text-slate-900 text-sm">{c}</p>
                </div>
              ))}
            </div>

            {/* ZIPs */}
            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-3">
              ZIPs We Cover
            </p>
            <div className="flex flex-wrap gap-2 mb-8">
              {SERVICE_AREA_ZIPS.map((zip) => (
                <span
                  key={zip}
                  className="text-xs font-bold text-slate-700 bg-white border border-slate-200 px-3 py-1.5 rounded-full"
                >
                  {zip}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 bg-slate-900 text-white p-5 rounded-2xl">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden shrink-0 border-2 border-white/10">
                <Image src="/images/hvac-van.jpg" alt="Service van" fill className="object-cover" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-sky-400 uppercase tracking-widest mb-1">
                  Outside these ZIPs?
                </p>
                <p className="text-sm font-semibold text-slate-200 leading-snug">
                  Call us anyway — we frequently travel for installs and
                  referral customers.
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative h-[560px] rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
              <iframe
                title="Platinum Air Repair Service Area Map"
                src="https://maps.google.com/maps?q=Ellabell,+GA&t=&z=10&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {/* Floating HQ card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-2xl border border-slate-100 max-w-[280px]">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 bg-gradient-to-br from-sky-500 to-blue-700 rounded-lg flex items-center justify-center text-white">
                  <Snowflake size={16} />
                </div>
                <p className="text-[11px] font-bold text-sky-600 uppercase tracking-widest">
                  Headquarters
                </p>
              </div>
              <p className="font-black text-slate-900 text-lg leading-tight mb-1">
                55 Kings Way
              </p>
              <p className="text-sm font-semibold text-slate-600">
                Ellabell, GA 31308
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- COMMUNITY HEROES DISCOUNT SECTION --- */}
      <section id="discounts" className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -skew-x-12 translate-x-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl">
            <Image
              src="/images/community-hero.jpg"
              alt="Community Heroes"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-slate-900/20"></div>
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl border border-white/40">
              <p className="text-[11px] font-bold text-emerald-600 uppercase tracking-widest mb-1">
                Automatic at checkout
              </p>
              <p className="font-black text-3xl text-slate-900">10% off</p>
              <p className="text-sm font-semibold text-slate-600">
                repair & service — just mention it when you book
              </p>
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full font-bold text-xs uppercase tracking-widest mb-6 border border-emerald-100">
              <BadgePercent size={16} /> Community Hero Program
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-[-0.02em]">
              Supporting our{" "}
              <span className="font-serif italic font-normal text-emerald-600">
                community heroes.
              </span>
            </h2>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
              At Platinum Air Repair LLC, we proudly support the hardworking
              individuals who serve and strengthen Southeast Georgia. As a
              family-owned company, we&apos;re honored to offer discounts to
              those who dedicate themselves to protecting, building, and
              supporting our region.
            </p>
            <ul className="space-y-4 mb-10">
              <li className="flex items-center gap-3 font-bold text-slate-800 text-lg">
                <CheckCircle2 className="text-emerald-500" size={24} /> Military
                & Veterans
              </li>
              <li className="flex items-center gap-3 font-bold text-slate-800 text-lg">
                <CheckCircle2 className="text-emerald-500" size={24} /> Police,
                Fire & EMS
              </li>
              <li className="flex items-center gap-3 font-bold text-slate-800 text-lg">
                <CheckCircle2 className="text-emerald-500" size={24} /> Healthcare
                Workers & Teachers
              </li>
            </ul>
            <p className="text-slate-500 italic font-serif text-base">
              ID verification at the appointment — no paperwork headache.
            </p>
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US / STATS --- */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-800 text-center">
            <div className="p-6">
              <p className="text-6xl font-black text-sky-400 mb-2 font-serif italic">
                25+
              </p>
              <p className="text-xs uppercase tracking-widest font-bold text-slate-400">
                Years Experience
              </p>
            </div>
            <div className="p-6">
              <p className="text-6xl font-black text-sky-400 mb-2 font-serif italic">
                24/7
              </p>
              <p className="text-xs uppercase tracking-widest font-bold text-slate-400">
                Emergency Dispatch
              </p>
            </div>
            <div className="p-6">
              <p className="text-6xl font-black text-sky-400 mb-2 font-serif italic">
                5.0★
              </p>
              <p className="text-xs uppercase tracking-widest font-bold text-slate-400">
                Homeowner Rated
              </p>
            </div>
            <div className="p-6">
              <p className="text-6xl font-black text-sky-400 mb-2 font-serif italic">
                3
              </p>
              <p className="text-xs uppercase tracking-widest font-bold text-slate-400">
                Counties Served
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- REVIEWS / TESTIMONIALS --- */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sky-600 font-bold tracking-widest uppercase text-sm mb-3">
              Reviews
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-[-0.02em]">
              Real words from{" "}
              <span className="font-serif italic font-normal text-slate-600">
                real neighbors.
              </span>
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote:
                  "Cory and his crew did a great job and did it quickly at a fair price! Highly recommend them for anyone needing HVAC work.",
                name: "Melissa T.",
                loc: "Richmond Hill, GA",
                service: "A/C Repair",
              },
              {
                quote:
                  "Reliable, reasonable and fixed my air conditioner same day. It's hard to find honest service like this anymore.",
                name: "James H.",
                loc: "Pooler, GA",
                service: "Same-Day Diagnostic",
              },
              {
                quote:
                  "Solved my HVAC problem quick and efficiently. Professional from the first phone call to the final handshake.",
                name: "Sarah B.",
                loc: "Savannah, GA",
                service: "Full System Install",
              },
            ].map((r, i) => (
              <div
                key={i}
                className="bg-white p-10 rounded-[2rem] shadow-sm border border-slate-100 text-left relative"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex text-orange-400">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star key={s} size={20} className="fill-current" />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    {r.service}
                  </span>
                </div>
                <p className="font-serif italic text-slate-700 text-xl leading-relaxed mb-8">
                  &ldquo;{r.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3 pt-6 border-t border-slate-100">
                  <div className="w-10 h-10 bg-gradient-to-br from-sky-100 to-sky-200 rounded-full flex items-center justify-center font-black text-sky-700">
                    {r.name[0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{r.name}</p>
                    <p className="text-xs font-medium text-slate-500">{r.loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- FAQ --- */}
      <section id="faq" className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sky-600 font-bold tracking-widest uppercase text-sm mb-3">
              FAQ
            </h2>
            <h3 className="text-4xl md:text-5xl font-black text-slate-900 tracking-[-0.02em]">
              Answers{" "}
              <span className="font-serif italic font-normal text-slate-600">
                before you ask.
              </span>
            </h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((f, i) => (
              <details
                key={i}
                className="group bg-slate-50 hover:bg-white border border-slate-200 hover:border-sky-200 rounded-2xl overflow-hidden transition-all hover:shadow-lg"
              >
                <summary className="flex items-center justify-between gap-4 p-6 cursor-pointer">
                  <span className="font-black text-slate-900 text-lg">{f.q}</span>
                  <span className="faq-chevron shrink-0 w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-700 group-hover:bg-sky-500 group-hover:border-sky-500 group-hover:text-white transition-all">
                    <Plus size={18} />
                  </span>
                </summary>
                <div className="px-6 pb-6 text-slate-600 font-medium leading-relaxed">
                  {f.a}
                </div>
              </details>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-slate-500 font-medium mb-4">
              Didn&apos;t see your question?
            </p>
            <a
              href="tel:9129800066"
              className="inline-flex items-center gap-2 font-bold text-slate-900 hover:text-sky-600 border-b-2 border-slate-300 hover:border-sky-500 pb-1 transition-colors"
            >
              <Phone size={16} /> Call (912) 980-0066 — we answer 24/7
            </a>
          </div>
        </div>
      </section>

      {/* --- BOTTOM CTA --- */}
      <section id="contact" className="py-24 bg-slate-50 relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-sky-500 via-blue-600 to-blue-700 rounded-[3rem] p-12 md:p-20 text-center shadow-2xl relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-orange-400/20 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-[-0.02em]">
                Don&apos;t sweat the{" "}
                <span className="font-serif italic font-normal text-orange-200">
                  Georgia heat.
                </span>
              </h2>
              <p className="text-xl text-sky-100 mb-10 max-w-2xl mx-auto font-medium">
                Our experienced HVAC technicians are ready to restore your
                comfort — today, not next week.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-4">
                <a
                  href="tel:9129800066"
                  className="bg-white text-blue-700 px-10 py-5 rounded-full font-black text-lg shadow-xl hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-2"
                >
                  <Phone size={22} /> Call (912) 980-0066
                </a>
                <button className="bg-slate-900 text-white px-10 py-5 rounded-full font-black text-lg shadow-xl hover:bg-slate-800 transition-colors">
                  Book Service Online
                </button>
              </div>
              <p className="text-sky-200 text-sm font-semibold mt-8">
                Live dispatch · Answers in under 2 minutes · 24/7/365
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-950 text-slate-400 py-16 border-t-[6px] border-sky-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-sky-500 rounded-lg flex items-center justify-center text-white shadow-lg">
                <Snowflake size={20} />
              </div>
              <span className="font-black text-2xl text-white tracking-tight uppercase">
                Platinum Air
              </span>
            </div>
            <p className="mb-6 font-medium max-w-sm leading-relaxed text-sm">
              Family-Owned. Experience-Driven. Community-Focused. Treating every
              home like our own with honest recommendations and lasting repairs.
            </p>
            <div className="flex items-center gap-2 text-sm font-bold text-white mb-2">
              <MapPin size={16} className="text-sky-500" /> 55 Kings Way,
              Ellabell, GA 31308
            </div>
            <a
              href="tel:9129800066"
              className="flex items-center gap-2 text-sm font-bold text-white hover:text-sky-400 transition-colors"
            >
              <Phone size={16} className="text-sky-500" /> (912) 980-0066
            </a>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">
              Services
            </h4>
            <ul className="space-y-3 font-medium text-sm">
              <li><a href="#services" className="hover:text-white transition-colors">A/C Installation</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">A/C Repair & Parts</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Heating Systems</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Duct & Air Quality</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Water Heaters</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Comfort Club</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">
              Hours
            </h4>
            <ul className="space-y-3 font-medium text-sm">
              <li className="flex justify-between"><span>Mon–Fri</span><span className="text-white font-bold">7a – 7p</span></li>
              <li className="flex justify-between"><span>Saturday</span><span className="text-white font-bold">8a – 5p</span></li>
              <li className="flex justify-between"><span>Sunday</span><span className="text-white font-bold">By call</span></li>
              <li className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-2 text-emerald-400 font-bold">
                <span className="relative flex h-2 w-2">
                  <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                </span>
                Emergency 24/7
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">
              Payments
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <li className="bg-slate-900 py-2 px-3 rounded-md text-center border border-slate-800">Apple Pay</li>
              <li className="bg-slate-900 py-2 px-3 rounded-md text-center border border-slate-800">Zelle</li>
              <li className="bg-slate-900 py-2 px-3 rounded-md text-center border border-slate-800">Venmo</li>
              <li className="bg-slate-900 py-2 px-3 rounded-md text-center border border-slate-800">Cards</li>
              <li className="bg-slate-900 py-2 px-3 rounded-md text-center border border-slate-800">Cash</li>
              <li className="bg-slate-900 py-2 px-3 rounded-md text-center border border-slate-800">Check</li>
            </ul>
            <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mt-4">
              Financing available
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-slate-800 text-xs font-semibold flex flex-col md:flex-row justify-between items-center gap-4">
          <p>
            © {new Date().getFullYear()} Platinum Air Repair LLC · Licensed &
            Insured · All Rights Reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
