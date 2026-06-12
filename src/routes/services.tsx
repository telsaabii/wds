import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import { images, WHATSAPP_URL } from "@/lib/site";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | Wafica Design | Wedding Planning in Beirut" },
      {
        name: "description",
        content:
          "Full wedding planning and design, engagements, floral and stage installations, baby showers, corporate events and day-of coordination in Beirut, Lebanon.",
      },
      { property: "og:title", content: "Services | Wafica Design" },
      {
        property: "og:description",
        content: "Everything your event needs, designed and produced in-house.",
      },
    ],
    links: [{ rel: "canonical", href: "/services" }],
  }),
  component: Services,
});

const services = [
  {
    n: "01",
    title: "Full Wedding Planning & Design",
    desc: "From concept and budgeting to the final walkthrough. We design the entire day and run it on the ground, so you live it as a guest.",
    img: images.work2,
  },
  {
    n: "02",
    title: "Engagement & Proposal Setups",
    desc: "Intimate, cinematic moments staged with florals, light and detail. Whether a private proposal or a grand katb el kteb.",
    img: images.work3,
  },
  {
    n: "03",
    title: "Floral & Stage (Kosha) Installations",
    desc: "Statement arches, suspended florals and full stage builds. Designed in-house and produced by our own team.",
    img: images.work5,
  },
  {
    n: "04",
    title: "Baby Showers & Birthdays",
    desc: "Playful but refined celebrations. Backdrops, dessert tables and styling that photograph beautifully and feel personal.",
    img: images.work4,
  },
  {
    n: "05",
    title: "Corporate & Private Events",
    desc: "Galas, launches and private gatherings with the same precision we bring to weddings, on brand and on time.",
    img: images.work7,
  },
  {
    n: "06",
    title: "Day-of Coordination & Styling",
    desc: "Already planned your day? We step in to style and direct, managing suppliers and timeline so nothing slips.",
    img: images.work6,
  },
];

const steps = [
  { n: "01", title: "Consultation", desc: "We listen, learn your vision and your budget." },
  { n: "02", title: "Concept & Moodboard", desc: "A bespoke direction, drawn for your day." },
  { n: "03", title: "Design & Production", desc: "We build everything, manage every supplier." },
  { n: "04", title: "The Big Day", desc: "You celebrate. We run it, end to end." },
];

const faqs = [
  {
    q: "How far in advance should we book?",
    a: "For full weddings we recommend 8 to 12 months. Smaller celebrations can be arranged with less notice, but the earlier we start, the more we can create.",
  },
  {
    q: "Do you work outside Beirut?",
    a: "Yes. We design and produce events across all of Lebanon, from mountain venues to coastal estates.",
  },
  {
    q: "Are there minimum budgets?",
    a: "Every event is quoted individually. We will be transparent from the first conversation about what your budget can achieve.",
  },
  {
    q: "Can you work with our chosen venue?",
    a: "Absolutely. We design around your venue and coordinate directly with their team and suppliers.",
  },
  {
    q: "Do you handle suppliers and vendors?",
    a: "Yes. We manage florals, lighting, catering, entertainment and logistics so you have a single point of contact.",
  },
];

function Services() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <SiteLayout>
      {/* Hero */}
      <section className="flex min-h-[50vh] items-center bg-ivory pt-20">
        <div className="lux-container py-24">
          <Reveal>
            <p className="eyebrow">Services</p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(36px,5vw,60px)] leading-[1.1]">
              Everything your event <em className="italic text-gold">needs.</em>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Editorial rows */}
      <section className="bg-ivory pb-24 md:pb-36">
        <div className="lux-container border-t border-line">
          {services.map((s, i) => (
            <div
              key={s.n}
              className="grid grid-cols-1 items-center gap-8 border-b border-line py-14 md:grid-cols-12 md:gap-12 md:py-20"
            >
              <Reveal
                variant="image"
                className={`md:col-span-5 ${i % 2 === 1 ? "md:order-2" : ""}`}
              >
                <div className="img-frame aspect-[16/10] w-full">
                  <img src={s.img} alt={s.title} loading="lazy" />
                </div>
              </Reveal>
              <Reveal className={`md:col-span-7 ${i % 2 === 1 ? "md:order-1 md:pr-12" : "md:pl-12"}`} delay={100}>
                <div className="flex items-baseline gap-5">
                  <span className="font-sans text-2xl font-light tabular-nums text-gold">{s.n}</span>
                  <h2 className="font-display text-[clamp(24px,3vw,30px)] leading-tight">
                    {s.title}
                  </h2>
                </div>
                <p className="mt-5 max-w-md text-taupe">{s.desc}</p>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lux-link mt-7 inline-block"
                >
                  Inquire →
                </a>
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="border-y border-line bg-ivory py-24 md:py-36">
        <div className="lux-container">
          <Reveal className="mb-16">
            <p className="eyebrow">How It Works</p>
            <h2 className="mt-5 font-display text-[clamp(30px,3.5vw,44px)]">From first call to last dance</h2>
          </Reveal>
          <div className="relative grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-8">
            <div className="absolute left-0 right-0 top-6 hidden h-px bg-gold/40 md:block" />
            {steps.map((st, i) => (
              <Reveal key={st.n} className="relative" delay={i * 90}>
                <div className="mb-5 flex h-12 w-12 items-center justify-center border border-gold bg-ivory font-sans text-xl font-light tabular-nums text-gold">
                  {st.n}
                </div>
                <h3 className="font-display text-[22px]">{st.title}</h3>
                <p className="mt-2 text-[15px] text-taupe">{st.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="lux-container grid grid-cols-1 gap-12 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow">Questions</p>
            <h2 className="mt-5 font-display text-[clamp(28px,3vw,40px)] leading-tight">
              Good to know
            </h2>
          </Reveal>
          <div className="md:col-span-8">
            <div className="border-t border-line">
              {faqs.map((f, i) => {
                const isOpen = open === i;
                return (
                  <div key={f.q} className="border-b border-line">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-center justify-between gap-6 py-6 text-left"
                      aria-expanded={isOpen}
                    >
                      <span className="font-display text-[22px] leading-snug">{f.q}</span>
                      <span className="shrink-0 text-2xl font-light text-gold">
                        {isOpen ? "–" : "+"}
                      </span>
                    </button>
                    <div
                      className="grid transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-xl pb-6 text-taupe">{f.a}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
