import { useState } from "react";

// Main one-page landing page for the Vite + React + Tailwind app.
// Update the placeholders below before launch.

// -----------------------------------------------------------------------------
// BRAND ASSETS / TOKENS
// Replace these placeholders first. If you leave them as-is, the component uses
// fallbacks so the page still renders while you are editing.
// -----------------------------------------------------------------------------
const LOGO_PATH = "[LOGO_PATH]"; // Replace with your logo file path or image URL.
const PRIMARY_BRAND_COLOR = "[PRIMARY_BRAND_COLOR]"; // Best as a hex value, example: #1d4d78
const SECONDARY_BRAND_COLOR = "[SECONDARY_BRAND_COLOR]"; // Best as a hex value, example: #eff3f7
const ACCENT_COLOR = "[ACCENT_COLOR]"; // Best as a hex value, example: #f08c24
const BRAND_FONT_FAMILY = "[BRAND_FONT_FAMILY]"; // Example: "'Barlow Semi Condensed', 'Segoe UI', sans-serif"

// -----------------------------------------------------------------------------
// LINKS / CONTACT INFO
// Replace these placeholders before launch.
// -----------------------------------------------------------------------------
const CALENDLY_LINK = "[CALENDLY_LINK]"; // Main CTA link
const PHONE_NUMBER = "[PHONE_NUMBER]"; // Example: (555) 555-5555
const EMAIL_ADDRESS = "[EMAIL_ADDRESS]"; // Example: hello@ironcladops.com
const INSTAGRAM_LINK = "[INSTAGRAM_LINK]"; // Example: https://instagram.com/yourhandle
const FACEBOOK_LINK = "[FACEBOOK_LINK]"; // Example: https://facebook.com/yourpage
const SERVICE_AREA = "[SERVICE_AREA]"; // Example: Dallas-Fort Worth, TX

const navigation = [
  { label: "What We Fix", target: "problems" },
  { label: "Services", target: "services" },
  { label: "Who It's For", target: "industries" },
  { label: "How It Works", target: "process" },
  { label: "About", target: "about" },
];

const problems = [
  {
    title: "Leads slip through the cracks",
    description: "Calls, form fills, and referrals come in, but nobody owns the handoff from first contact to booked work.",
  },
  {
    title: "Missed calls and weak follow-up",
    description: "Good revenue dies in voicemail, slow callbacks, and follow-up that depends on whoever remembers it.",
  },
  {
    title: "No real CRM process",
    description: "The team has software, but not a system. Notes are scattered, stages are muddy, and the pipeline cannot be trusted.",
  },
  {
    title: "Customer communication feels scattered",
    description: "Texts, calls, DMs, and office messages all move, but the customer experience still feels inconsistent.",
  },
  {
    title: "Operations stay inconsistent",
    description: "Every job gets handled a little differently, which leads to mistakes, rework, and constant owner intervention.",
  },
  {
    title: "The website does not convert",
    description: "Traffic lands, but the offer is soft, the trust is weak, and the next step is not clear enough to convert.",
  },
  {
    title: "No SOPs means owner chaos",
    description: "When the process lives in the owner's head, growth creates more pressure instead of more control.",
  },
];

const services = [
  {
    id: "01",
    title: "Lead Management Systems",
    description: "Tighten intake, call handling, response timing, and lead routing so every inquiry has a next step.",
    outcome: "More real opportunities get worked instead of quietly going cold.",
  },
  {
    id: "02",
    title: "CRM & Pipeline Setup",
    description: "Clean up stages, ownership, notes, tags, and visibility so the backend reflects real activity.",
    outcome: "You can see where deals stall, who owns them, and what needs attention next.",
  },
  {
    id: "03",
    title: "Follow-Up Automation",
    description: "Build practical automations for callbacks, estimate reminders, confirmations, and reactivation.",
    outcome: "Faster response without stacking more manual admin work on the team.",
  },
  {
    id: "04",
    title: "SOP & Workflow Design",
    description: "Turn repeatable tasks into SOPs and workflows your office staff and field team can actually use.",
    outcome: "Less firefighting and fewer routine tasks bouncing back to the owner.",
  },
  {
    id: "05",
    title: "Website & Conversion Cleanup",
    description: "Sharpen offers, messaging, calls to action, trust signals, and lead capture flow so the site pulls harder.",
    outcome: "A stronger front end that supports the rest of the operation instead of leaking attention.",
  },
  {
    id: "06",
    title: "Review & Reputation Systems",
    description: "Set up review request and follow-through systems that turn good jobs into public proof.",
    outcome: "A more credible brand that helps conversion before the phone even rings.",
  },
];

const industries = [
  "Plumbing",
  "HVAC",
  "Electrical",
  "Roofing",
  "Remodeling",
  "General Contractors",
  "Landscaping",
  "Cleaning Companies",
  "Pest Control",
  "Pressure Washing",
  "Junk Removal",
  "Pool Service",
  "Garage Door",
];

const processSteps = [
  {
    number: "01",
    title: "Find the gaps",
    description: "We look at lead flow, follow-up, customer communication, sales handoff, and operational weak spots.",
  },
  {
    number: "02",
    title: "Build the system",
    description: "We map the workflow, clean the structure, and build a process your team can actually run.",
  },
  {
    number: "03",
    title: "Install and refine",
    description: "We put the process into motion, tighten the rough edges, and make sure it works under pressure.",
  },
  {
    number: "04",
    title: "Support the operation",
    description: "You keep moving. The backend stays sharper, cleaner, and easier to manage as the business grows.",
  },
];

const benefits = [
  "Faster follow-up when new leads hit the business",
  "Fewer missed opportunities caused by weak admin flow",
  "Cleaner pipeline visibility and better ownership inside the CRM",
  "Less day-to-day chaos sitting on the owner's shoulders",
  "A more professional customer experience from first contact to job completion",
  "Stronger operational consistency across office, dispatch, and field touchpoints",
];

const heroFlow = [
  { label: "Lead hits the line", detail: "Calls, forms, DMs, referrals" },
  { label: "Response gets handled", detail: "Callbacks, texts, booking steps" },
  { label: "Pipeline stays clean", detail: "Stages, ownership, next action" },
  { label: "Jobs move forward", detail: "Booked, tracked, followed through" },
];

function isPlaceholder(value) {
  return typeof value === "string" && /^\[[A-Z0-9_]+\]$/.test(value.trim());
}

function resolvePlaceholder(value, fallback) {
  return isPlaceholder(value) ? fallback : value;
}

function toRgba(color, alpha, fallback) {
  if (typeof color !== "string") return fallback;

  const hex = color.trim().replace("#", "");

  if (/^[0-9A-Fa-f]{3}$/.test(hex)) {
    const expanded = hex
      .split("")
      .map((char) => char + char)
      .join("");
    const intValue = Number.parseInt(expanded, 16);
    const r = (intValue >> 16) & 255;
    const g = (intValue >> 8) & 255;
    const b = intValue & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  if (/^[0-9A-Fa-f]{6}$/.test(hex)) {
    const intValue = Number.parseInt(hex, 16);
    const r = (intValue >> 16) & 255;
    const g = (intValue >> 8) & 255;
    const b = intValue & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  return fallback;
}

function getContrastTextColor(backgroundColor, darkText = "#081018", lightText = "#f8fafc") {
  if (typeof backgroundColor !== "string") return lightText;

  const hex = backgroundColor.trim().replace("#", "");
  const normalized =
    /^[0-9A-Fa-f]{3}$/.test(hex)
      ? hex
          .split("")
          .map((char) => char + char)
          .join("")
      : hex;

  if (!/^[0-9A-Fa-f]{6}$/.test(normalized)) return lightText;

  const intValue = Number.parseInt(normalized, 16);
  const r = (intValue >> 16) & 255;
  const g = (intValue >> 8) & 255;
  const b = intValue & 255;
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;

  return brightness >= 165 ? darkText : lightText;
}

function SectionHeading({ eyebrow, title, description, align = "left", eyebrowStyle }) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="text-xs font-semibold uppercase tracking-[0.32em]" style={eyebrowStyle}>
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-black uppercase leading-[0.95] text-white md:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-slate-200 md:text-[1.05rem]">{description}</p>
    </div>
  );
}

export default function IroncladOpsLandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const brand = {
    logoPath: LOGO_PATH,
    primary: resolvePlaceholder(PRIMARY_BRAND_COLOR, "#1d4d78"),
    secondary: resolvePlaceholder(SECONDARY_BRAND_COLOR, "#eff3f7"),
    accent: resolvePlaceholder(ACCENT_COLOR, "#f08c24"),
    fontFamily: resolvePlaceholder(
      BRAND_FONT_FAMILY,
      "'Barlow Semi Condensed', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
    ),
  };

  const hasCustomLogo = !isPlaceholder(LOGO_PATH);
  const hasCalendlyLink = !isPlaceholder(CALENDLY_LINK);
  const hasInstagramLink = !isPlaceholder(INSTAGRAM_LINK);
  const hasFacebookLink = !isPlaceholder(FACEBOOK_LINK);
  const hasPhoneNumber = !isPlaceholder(PHONE_NUMBER);
  const hasEmailAddress = !isPlaceholder(EMAIL_ADDRESS);

  const calendlyHref = hasCalendlyLink ? CALENDLY_LINK : "#final-cta";
  const phoneHref = hasPhoneNumber ? `tel:${PHONE_NUMBER}` : "#footer-contact";
  const emailHref = hasEmailAddress ? `mailto:${EMAIL_ADDRESS}` : "#footer-contact";
  const instagramHref = hasInstagramLink ? INSTAGRAM_LINK : "#footer-contact";
  const facebookHref = hasFacebookLink ? FACEBOOK_LINK : "#footer-contact";

  const pageStyle = {
    backgroundColor: "#090d12",
    color: "#f8fafc",
    fontFamily: brand.fontFamily,
  };

  const steelLine = toRgba(brand.secondary, 0.08, "rgba(226, 232, 240, 0.08)");
  const brandGlow = toRgba(brand.primary, 0.28, "rgba(29, 77, 120, 0.28)");
  const brandGlowSoft = toRgba(brand.primary, 0.18, "rgba(29, 77, 120, 0.18)");
  const accentGlow = toRgba(brand.accent, 0.14, "rgba(240, 140, 36, 0.14)");
  const accentBorder = toRgba(brand.accent, 0.58, "rgba(240, 140, 36, 0.58)");
  const primaryButtonText = getContrastTextColor(brand.accent);
  const primaryButtonShadow = toRgba(brand.accent, 0.28, "rgba(240, 140, 36, 0.28)");
  const secondaryButtonSurface = "rgba(7, 10, 15, 0.45)";

  const scrollToSection = (target) => {
    const section = document.getElementById(target);
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
    setIsMenuOpen(false);
  };

  return (
    <div style={pageStyle} className="min-h-screen">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-900"
      >
        Skip to content
      </a>

      <div className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: [
              `radial-gradient(circle at top left, ${brandGlow}, transparent 30%)`,
              `radial-gradient(circle at 85% 12%, ${accentGlow}, transparent 20%)`,
              "linear-gradient(180deg, rgba(12, 18, 26, 0.72), rgba(9, 13, 18, 1))",
            ].join(", "),
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-15"
          style={{
            backgroundImage: `
              linear-gradient(${steelLine} 1px, transparent 1px),
              linear-gradient(90deg, ${steelLine} 1px, transparent 1px)
            `,
            backgroundSize: "88px 88px",
            maskImage: "linear-gradient(180deg, rgba(0,0,0,0.9), transparent 85%)",
          }}
        />

        <header
          className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl"
          style={{ backgroundColor: "rgba(9, 13, 18, 0.82)" }}
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8">
            <a href="#hero" className="flex items-center gap-4">
              {hasCustomLogo ? (
                <img src={brand.logoPath} alt="Ironclad Ops logo" className="h-11 w-auto object-contain" />
              ) : (
                <div
                  className="grid h-11 w-11 place-items-center rounded-full border text-sm font-black uppercase"
                  style={{
                    borderColor: accentBorder,
                    background: `linear-gradient(135deg, ${brandGlowSoft}, rgba(255,255,255,0.02))`,
                  }}
                >
                  IO
                </div>
              )}

              <div>
                <p className="text-sm font-black uppercase tracking-[0.28em] text-white">Ironclad Ops</p>
                <p className="text-[10px] uppercase tracking-[0.32em] text-slate-300">
                  Operations + Growth Support
                </p>
              </div>
            </a>

            <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
              {navigation.map((item) => (
                <button
                  key={item.target}
                  type="button"
                  onClick={() => scrollToSection(item.target)}
                  className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-100 transition hover:text-white focus-visible:outline-none focus-visible:text-white"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <button
                type="button"
                onClick={() => scrollToSection("problems")}
                className="rounded-full border border-white/18 bg-black/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.22em] text-slate-50 transition hover:border-white/32 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Learn What We Fix
              </button>
              <a
                href={calendlyHref}
                target={hasCalendlyLink ? "_blank" : undefined}
                rel={hasCalendlyLink ? "noreferrer" : undefined}
                className="inline-flex items-center gap-2 rounded-full border border-transparent px-5 py-2.5 text-xs font-black uppercase tracking-[0.22em] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                style={{
                  backgroundColor: brand.accent,
                  color: primaryButtonText,
                  boxShadow: `0 14px 32px ${primaryButtonShadow}`,
                }}
              >
                Book a Strategy Call
                <ArrowUpRightIcon />
              </a>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-white transition hover:border-white/30 hover:bg-white/5 lg:hidden"
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>

          {isMenuOpen && (
            <div
              id="mobile-navigation"
              className="border-t border-white/10 px-5 py-5 lg:hidden"
              style={{ backgroundColor: "rgba(9, 13, 18, 0.96)" }}
            >
              <nav className="flex flex-col gap-3" aria-label="Mobile">
                {navigation.map((item) => (
                  <button
                    key={item.target}
                    type="button"
                    onClick={() => scrollToSection(item.target)}
                    className="rounded-2xl border border-white/14 bg-black/20 px-4 py-3 text-left text-sm font-semibold uppercase tracking-[0.2em] text-slate-50 transition hover:border-white/25 hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                  >
                    {item.label}
                  </button>
                ))}
                <a
                  href={calendlyHref}
                  target={hasCalendlyLink ? "_blank" : undefined}
                  rel={hasCalendlyLink ? "noreferrer" : undefined}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl border border-transparent px-4 py-3 text-sm font-black uppercase tracking-[0.2em] transition duration-200 hover:brightness-110 active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  style={{
                    backgroundColor: brand.accent,
                    color: primaryButtonText,
                    boxShadow: `0 14px 32px ${primaryButtonShadow}`,
                  }}
                >
                  Book a Strategy Call
                  <ArrowUpRightIcon />
                </a>
              </nav>
            </div>
          )}
        </header>

        <main id="main-content" className="relative z-10">
          <section id="hero" className="relative scroll-mt-28">
            <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-12 sm:px-6 md:pb-28 md:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8 lg:pb-32 lg:pt-20">
              <div className="relative z-10 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className="rounded-full border px-4 py-2 text-[11px] font-bold uppercase tracking-[0.28em]"
                    style={{
                      borderColor: accentBorder,
                      color: brand.secondary,
                      backgroundColor: "rgba(255,255,255,0.03)",
                    }}
                  >
                    Built for trades and local service operators
                  </span>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-slate-300">
                    Serving {SERVICE_AREA}
                  </span>
                </div>

                <p className="mt-8 text-sm font-black uppercase tracking-[0.34em]" style={{ color: brand.accent }}>
                  Ironclad Ops
                </p>

                <h1 className="mt-4 max-w-4xl text-5xl font-black uppercase leading-[0.92] text-white sm:text-6xl lg:text-[4.7rem]">
                  Fix the backend.
                  <span className="block" style={{ color: brand.secondary }}>
                    Capture more leads.
                  </span>
                  <span className="block">Run a tighter operation.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
                  Ironclad Ops helps service businesses tighten lead handling, follow-up, CRM structure, customer
                  communication, and SOPs so growth does not turn into daily chaos.
                </p>

                <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                  <a
                    href={calendlyHref}
                    target={hasCalendlyLink ? "_blank" : undefined}
                    rel={hasCalendlyLink ? "noreferrer" : undefined}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-7 py-4 text-sm font-black uppercase tracking-[0.24em] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                    style={{
                      backgroundColor: brand.accent,
                      color: primaryButtonText,
                      boxShadow: `0 16px 36px ${primaryButtonShadow}`,
                    }}
                  >
                    Book a Strategy Call
                    <ArrowUpRightIcon />
                  </a>
                  <button
                    type="button"
                    onClick={() => scrollToSection("problems")}
                    className="inline-flex items-center justify-center rounded-full border border-white/18 px-7 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-white transition hover:border-white/32 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                    style={{ backgroundColor: secondaryButtonSurface }}
                  >
                    Learn What We Fix
                  </button>
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {[
                    "Lead handling that does not leak money",
                    "Follow-up systems that keep momentum moving",
                    "Clearer CRM structure and pipeline ownership",
                    "Operational cleanup that reduces owner overload",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3 border-t border-white/10 pt-4">
                      <span
                        className="mt-1 h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: brand.accent, boxShadow: `0 0 18px ${accentGlow}` }}
                      />
                      <p className="text-sm leading-7 text-slate-200">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6 text-sm text-slate-300">
                  <a href={phoneHref} className="inline-flex items-center gap-2 transition hover:text-white">
                    <PhoneIcon />
                    <span>{PHONE_NUMBER}</span>
                  </a>
                  <a href={emailHref} className="inline-flex items-center gap-2 transition hover:text-white">
                    <MailIcon />
                    <span>{EMAIL_ADDRESS}</span>
                  </a>
                </div>
              </div>

              <div className="relative z-10 flex items-center">
                <div className="relative w-full overflow-hidden rounded-[2rem] border border-white/12">
                  <div
                    className="absolute inset-0"
                    style={{
                      backgroundImage: [
                        `linear-gradient(160deg, ${brandGlow}, rgba(7, 10, 15, 0.99) 54%)`,
                        `radial-gradient(circle at 80% 20%, ${accentGlow}, transparent 18%)`,
                      ].join(", "),
                    }}
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/8 via-transparent to-black/18" />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-12"
                    style={{
                      backgroundImage: `
                        linear-gradient(${steelLine} 1px, transparent 1px),
                        linear-gradient(90deg, ${steelLine} 1px, transparent 1px)
                      `,
                      backgroundSize: "56px 56px",
                    }}
                  />

                  <div className="relative flex min-h-[520px] flex-col justify-between p-6 sm:p-8">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-black uppercase tracking-[0.28em]" style={{ color: brand.secondary }}>
                          Ironclad Field Board
                        </p>
                        <p className="mt-2 max-w-sm text-sm leading-7 text-slate-200">
                          Backend systems built to hold up when call volume rises, jobs stack up, and the owner cannot
                          keep chasing loose ends.
                        </p>
                      </div>
                      <div className="rounded-full border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.28em] text-slate-200">
                        Operator Mode
                      </div>
                    </div>

                    <div className="grid gap-4 py-10">
                      {heroFlow.map((item, index) => (
                        <div
                          key={item.label}
                          className="grid gap-3 rounded-[1.6rem] border border-white/12 bg-black/28 p-5 transition duration-300 hover:-translate-y-1 hover:border-white/24 hover:bg-black/32 md:grid-cols-[72px_1fr]"
                        >
                          <div className="text-4xl font-black text-white/22">0{index + 1}</div>
                          <div>
                            <h2 className="text-xl font-black uppercase text-white">{item.label}</h2>
                            <p className="mt-2 text-sm leading-7 text-slate-100">{item.detail}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-end justify-between gap-4">
                      <div
                        className="inline-flex items-center gap-3 rounded-full border px-4 py-2 text-[11px] font-black uppercase tracking-[0.28em]"
                        style={{
                          borderColor: accentBorder,
                          backgroundColor: "rgba(255,255,255,0.04)",
                          color: brand.secondary,
                        }}
                      >
                        Built to hold pressure
                      </div>

                      <div className="relative h-28 w-28 shrink-0">
                        <div
                          className="absolute inset-0 rounded-full border border-dashed motion-safe:animate-spin"
                          style={{ borderColor: accentBorder, animationDuration: "18s" }}
                        />
                        <div
                          className="absolute inset-[12px] grid place-items-center rounded-full border bg-black/35 text-center"
                          style={{ borderColor: steelLine }}
                        >
                          <span className="px-2 text-[10px] font-black uppercase leading-tight tracking-[0.22em] text-white">
                            Ops
                            <br />
                            Growth
                            <br />
                            Systems
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="problems" className="scroll-mt-28 border-t border-white/10 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
              <SectionHeading
                eyebrow="What Usually Breaks First"
                eyebrowStyle={{ color: brand.accent }}
                title="When the phones ring, weak systems show up fast."
                description="Missed calls, loose follow-up, and messy processes cost jobs before they ever show up in a report."
              />

              <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {problems.map((problem, index) => (
                  <article
                    key={problem.title}
                    className="group relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-black/28 p-6 transition duration-300 hover:-translate-y-1 hover:border-white/22 hover:bg-black/32"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-px opacity-0 transition duration-300 group-hover:opacity-100"
                      style={{ background: `linear-gradient(90deg, transparent, ${brand.accent}, transparent)` }}
                    />
                    <p className="text-5xl font-black leading-none text-white/12">0{index + 1}</p>
                    <h3 className="mt-8 text-xl font-black uppercase text-white">{problem.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-100">{problem.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="services" className="scroll-mt-28 border-t border-white/10 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
              <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                <SectionHeading
                  eyebrow="Core Services"
                  eyebrowStyle={{ color: brand.accent }}
                  title="Practical support for the parts of the business owners get stuck carrying."
                  description="Hands-on operational cleanup built to improve speed, visibility, consistency, and conversion."
                />

                <div className="space-y-1">
                  {services.map((service) => (
                    <article
                      key={service.id}
                      className="grid gap-5 rounded-[1.5rem] border border-white/10 bg-black/22 px-5 py-7 md:grid-cols-[72px_1fr_1fr]"
                    >
                      <div className="text-sm font-black uppercase tracking-[0.24em]" style={{ color: brand.accent }}>
                        {service.id}
                      </div>
                      <div>
                        <h3 className="text-2xl font-black uppercase text-white">{service.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-slate-100">{service.description}</p>
                      </div>
                      <div className="pl-0 md:border-l md:border-white/10 md:pl-6">
                        <p className="text-[11px] font-black uppercase tracking-[0.24em] text-slate-300">
                          Owner Outcome
                        </p>
                        <p className="mt-3 text-sm leading-7 text-slate-100">{service.outcome}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="industries" className="scroll-mt-28 border-t border-white/10 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
              <SectionHeading
                eyebrow="Who It's For"
                eyebrowStyle={{ color: brand.accent }}
                title="Built for blue-collar service businesses that need stronger systems behind the work."
                description="If the company wins jobs through reputation, hustle, and real-world execution, the backend should be just as dependable as the field work."
              />

              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {industries.map((industry) => (
                  <div
                    key={industry}
                    className="rounded-[1.35rem] border border-white/12 bg-black/22 px-5 py-5 text-sm font-black uppercase tracking-[0.18em] text-white transition hover:border-white/24 hover:bg-black/30"
                  >
                    {industry}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="process" className="scroll-mt-28 border-t border-white/10 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
              <SectionHeading
                eyebrow="How It Works"
                eyebrowStyle={{ color: brand.accent }}
                title="Simple process. Clean execution. No extra fluff."
                description="The goal is simple: identify the weak spots, install better systems, and make the business easier to run."
              />

              <div className="mt-12 grid gap-5 lg:grid-cols-4">
                {processSteps.map((step) => (
                  <article
                    key={step.number}
                    className="relative overflow-hidden rounded-[1.75rem] border border-white/12 bg-black/28 p-6"
                  >
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-6 top-0 h-px"
                      style={{ background: `linear-gradient(90deg, transparent, ${brand.accent}, transparent)` }}
                    />
                    <p className="text-xs font-black uppercase tracking-[0.3em]" style={{ color: brand.accent }}>
                      Step {step.number}
                    </p>
                    <h3 className="mt-6 text-2xl font-black uppercase text-white">{step.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-100">{step.description}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section id="results" className="scroll-mt-28 border-t border-white/10 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
              <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
                <div>
                  <SectionHeading
                    eyebrow="Results That Matter"
                    eyebrowStyle={{ color: brand.accent }}
                    title="A tighter operation should feel better on both sides of the business."
                    description="No fake numbers. Just practical improvements that help the owner, the team, and the customer experience run cleaner."
                  />
                </div>

                <div className="space-y-4">
                  {benefits.map((benefit, index) => (
                    <div
                      key={benefit}
                      className="flex gap-5 rounded-[1.5rem] border border-white/12 bg-black/26 px-5 py-5 transition hover:border-white/22 hover:bg-black/30"
                    >
                      <div className="text-2xl font-black leading-none text-white/18">0{index + 1}</div>
                      <p className="text-sm leading-7 text-slate-100">{benefit}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="about" className="scroll-mt-28 border-t border-white/10 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
              <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
                <SectionHeading
                  eyebrow="About Ironclad Ops"
                  eyebrowStyle={{ color: brand.accent }}
                  title="A practical operations partner for service businesses that want tighter systems."
                  description="Ironclad Ops helps owners get control of the backend so growth feels more organized, professional, and repeatable."
                />

                <div className="space-y-6">
                  <div className="rounded-[1.75rem] border border-white/12 bg-black/26 p-7">
                    <p className="text-base leading-8 text-white">
                      This work is hands-on and operator-minded. The focus is fixing real process gaps, building
                      cleaner structure, and supporting service businesses that need stronger systems behind the scenes.
                    </p>
                    <p className="mt-5 text-base leading-8 text-slate-100">
                      It is for owners who are tired of losing momentum because lead handling is loose, follow-up is
                      inconsistent, or too much of the business still depends on them personally holding everything together.
                    </p>
                  </div>

                  <div className="rounded-[1.75rem] border border-dashed bg-black/20 p-7" style={{ borderColor: accentBorder }}>
                    <p className="text-xs font-black uppercase tracking-[0.3em]" style={{ color: brand.accent }}>
                      Founder Story Placeholder
                    </p>
                    {/* Replace this paragraph with your real founder background / story. */}
                    <p className="mt-4 text-base leading-8 text-slate-200">
                      [ADD YOUR FOUNDER STORY HERE: why you started Ironclad Ops, the kind of operators you want to
                      help, your background, and what makes your approach practical and grounded.]
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="final-cta" className="scroll-mt-28 border-t border-white/10 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
              <div
                className="relative overflow-hidden rounded-[2rem] border border-white/10 px-6 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-14"
                style={{
                  backgroundImage: [
                    `linear-gradient(145deg, ${brandGlow}, rgba(12, 18, 25, 0.98) 46%)`,
                    `radial-gradient(circle at 85% 18%, ${accentGlow}, transparent 20%)`,
                  ].join(", "),
                }}
              >
                <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/16" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-10"
                  style={{
                    backgroundImage: `
                      linear-gradient(${steelLine} 1px, transparent 1px),
                      linear-gradient(90deg, ${steelLine} 1px, transparent 1px)
                    `,
                    backgroundSize: "56px 56px",
                  }}
                />

                <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.32em]" style={{ color: brand.accent }}>
                      Ready To Tighten The Operation?
                    </p>
                    <h2 className="mt-4 max-w-4xl text-4xl font-black uppercase leading-[0.96] text-white md:text-5xl">
                      Book a strategy call and see where the backend is costing you momentum.
                    </h2>
                    <p className="mt-5 max-w-2xl text-base leading-8 text-slate-100 md:text-lg">
                      If lead flow, follow-up, CRM use, or day-to-day systems feel messy, this is the place to start.
                      We can look at what is breaking, what needs to tighten up, and what stronger execution can look like.
                    </p>
                  </div>

                  <div className="flex flex-col gap-4 lg:items-start lg:justify-end">
                    <a
                      href={calendlyHref}
                      target={hasCalendlyLink ? "_blank" : undefined}
                      rel={hasCalendlyLink ? "noreferrer" : undefined}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-transparent px-7 py-4 text-sm font-black uppercase tracking-[0.24em] transition duration-200 hover:-translate-y-0.5 hover:brightness-110 active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                      style={{
                        backgroundColor: brand.accent,
                        color: primaryButtonText,
                        boxShadow: `0 16px 36px ${primaryButtonShadow}`,
                      }}
                    >
                      Book a Strategy Call
                      <ArrowUpRightIcon />
                    </a>
                    <button
                      type="button"
                      onClick={() => scrollToSection("services")}
                      className="inline-flex items-center justify-center rounded-full border border-white/18 px-7 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-white transition hover:border-white/32 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                      style={{ backgroundColor: secondaryButtonSurface }}
                    >
                      Learn What We Fix
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer id="footer-contact" className="relative z-10 border-t border-white/10 py-10">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.28em] text-white">Ironclad Ops</p>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
                Operations and growth support for trades and local service businesses that need cleaner backend systems,
                tighter follow-up, and stronger day-to-day execution.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div className="space-y-3">
                <p className="text-[11px] font-black uppercase tracking-[0.28em] text-slate-300">Contact</p>
                <a href={phoneHref} className="block text-sm text-slate-200 transition hover:text-white">
                  {PHONE_NUMBER}
                </a>
                <a href={emailHref} className="block text-sm text-slate-200 transition hover:text-white">
                  {EMAIL_ADDRESS}
                </a>
                <p className="text-sm text-slate-300">{SERVICE_AREA}</p>
              </div>

              <div className="space-y-3">
                <p className="text-[11px] font-black uppercase tracking-[0.28em] text-slate-300">Social</p>
                <a
                  href={instagramHref}
                  target={hasInstagramLink ? "_blank" : undefined}
                  rel={hasInstagramLink ? "noreferrer" : undefined}
                  className="block text-sm text-slate-200 transition hover:text-white"
                >
                  Instagram
                </a>
                <a
                  href={facebookHref}
                  target={hasFacebookLink ? "_blank" : undefined}
                  rel={hasFacebookLink ? "noreferrer" : undefined}
                  className="block text-sm text-slate-200 transition hover:text-white"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-5 pt-5 text-xs uppercase tracking-[0.22em] text-slate-400 sm:px-6 lg:px-8">
            Copyright {new Date().getFullYear()} Ironclad Ops. All rights reserved.
          </div>
        </footer>
      </div>
    </div>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M6 14L14 6M8 6H14V12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <path
        d="M4 7H20M4 12H20M4 17H20"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
      <path
        d="M6 6L18 18M18 6L6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M5.4 2.8C5.9 2.3 6.7 2.3 7.2 2.8L9 4.6C9.5 5.1 9.5 5.9 9 6.4L8.2 7.2C8 7.4 7.9 7.7 8.1 8C9 9.8 10.2 11 12 11.9C12.3 12.1 12.6 12 12.8 11.8L13.6 11C14.1 10.5 14.9 10.5 15.4 11L17.2 12.8C17.7 13.3 17.7 14.1 17.2 14.6L15.9 15.9C15.2 16.6 14.2 16.9 13.2 16.7C10.6 16.2 8.2 14.7 6.1 12.6C4 10.5 2.5 8.1 2 5.5C1.8 4.5 2.1 3.5 2.8 2.8L4.1 1.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
      <path
        d="M3 5.5C3 4.7 3.7 4 4.5 4H15.5C16.3 4 17 4.7 17 5.5V14.5C17 15.3 16.3 16 15.5 16H4.5C3.7 16 3 15.3 3 14.5V5.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M4 6L10 10.5L16 6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
