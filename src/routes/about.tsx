import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Reveal } from "@/components/site/Reveal";
import { images } from "@/lib/site";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Wafica Design | Wedding & Event Studio in Beirut" },
      {
        name: "description",
        content:
          "Founded by Wafica Ramadan in Beirut in 2013, Wafica Design is a studio built on obsession with detail, designing weddings and events from scratch.",
      },
      { property: "og:title", content: "About Wafica Design" },
      {
        property: "og:description",
        content: "A studio built on obsession with detail. Beirut, since 2013.",
      },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: About,
});

function CountUp({ end, suffix }: { end: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [val, setVal] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started) {
          started = true;
          const dur = 1400;
          const t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min((t - t0) / dur, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(end * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [end]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

const values = [
  {
    eyebrow: "Principle 01",
    title: "Design from scratch",
    desc: "No templates, no recycled concepts. Every event begins with a blank page and your story.",
    img: images.work5,
  },
  {
    eyebrow: "Principle 02",
    title: "Obsessive execution",
    desc: "From the first sketch to the final flame, the details are managed down to the millimetre.",
    img: images.work6,
  },
  {
    eyebrow: "Principle 03",
    title: "One team, start to finish",
    desc: "The people who design your day are the people who run it. Nothing is handed off.",
    img: images.work1,
  },
];

function About() {
  return (
    <SiteLayout>
      {/* Hero */}
      <section className="bg-ivory pt-32 md:pt-40">
        <div className="lux-container pb-4">
          <Reveal>
            <p className="eyebrow">About Wafica</p>
            <h1 className="mt-4 max-w-2xl font-display text-[clamp(28px,3.5vw,40px)] leading-[1.15]">
              Built on obsession with <em className="italic text-gold">detail.</em>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Story */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="lux-container grid grid-cols-1 gap-14 md:grid-cols-12 md:gap-16">
          <Reveal variant="image" className="md:col-span-5">
            <div className="relative">
              <span className="absolute right-[-16px] top-4 hidden h-full w-full border border-gold md:block" />
              <div className="img-frame relative aspect-[3/4] w-full">
                <img
                  src={images.wafica}
                  alt="Wafica Ramadan, founder of Wafica Design"
                  loading="lazy"
                />
              </div>
            </div>
          </Reveal>
          <div className="md:col-span-7 md:pt-6">
            <Reveal>
              <p className="eyebrow">The Founder</p>
              <div className="mt-7 space-y-6 text-taupe">
                <p>
                  Wafica Design was founded in Beirut in 2013 by Wafica Ramadan, a designer with a
                  refusal to settle for the ordinary.
                </p>
                <p>
                  What began with a single wedding grew, almost entirely through word of mouth, into
                  one of Lebanon's most-followed event studios, with a community of more than 123,000.
                </p>
                <p>
                  Wafica still personally designs and oversees every event. The studio takes a
                  limited number of celebrations each season so that each one receives her full
                  attention.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-line bg-ivory py-20 text-espresso">
        <div className="lux-container grid grid-cols-1 divide-y divide-line md:grid-cols-3 md:divide-x md:divide-y-0">
          {[
            { end: 12, suffix: "+", label: "Years" },
            { end: 1000, suffix: "+", label: "Events" },
            { end: 123, suffix: "K", label: "Community" },
          ].map((s) => (
            <Reveal key={s.label} className="px-6 py-8 text-center">
              <p className="font-sans text-[clamp(34px,4.5vw,48px)] font-light tabular-nums text-gold">
                <CountUp end={s.end} suffix={s.suffix} />
              </p>
              <p className="eyebrow mt-2 text-taupe">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-ivory py-24 md:py-36">
        <div className="lux-container space-y-24 md:space-y-32">
          {values.map((v, i) => (
            <div
              key={v.title}
              className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-16"
            >
              <Reveal
                variant="image"
                className={`md:col-span-6 ${i % 2 === 1 ? "md:order-2" : ""}`}
              >
                <div className="img-frame aspect-[4/3] w-full">
                  <img src={v.img} alt={v.title} loading="lazy" />
                </div>
              </Reveal>
              <Reveal className={`md:col-span-6 ${i % 2 === 1 ? "md:order-1" : ""}`} delay={100}>
                <p className="eyebrow">{v.eyebrow}</p>
                <h3 className="mt-4 font-display text-[clamp(24px,3vw,34px)]">{v.title}</h3>
                <p className="mt-5 max-w-md text-taupe">{v.desc}</p>
              </Reveal>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
