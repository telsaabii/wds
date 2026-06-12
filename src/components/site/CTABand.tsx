import { Reveal } from "./Reveal";
import { WHATSAPP_URL } from "@/lib/site";

export function CTABand() {
  return (
    <section className="border-t border-line bg-ivory">
      <div className="lux-container grid grid-cols-1 items-end gap-8 py-24 md:grid-cols-12 md:py-32">
        <Reveal className="md:col-span-8">
          <p className="eyebrow">Begin</p>
          <h2 className="mt-5 max-w-2xl font-display text-[clamp(30px,3.5vw,44px)] leading-[1.15]">
            Let's plan something <em className="font-display italic text-gold">beautiful.</em>
          </h2>
          <p className="mt-7 max-w-md text-taupe">
            Tell us about your celebration. We design every detail from the ground up.
          </p>
        </Reveal>
        <Reveal className="md:col-span-4 md:justify-self-end" delay={120}>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="lux-btn lux-btn-primary"
          >
            Start the Conversation
          </a>
        </Reveal>
      </div>
    </section>
  );
}
