import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";
import {
  WHATSAPP_URL,
  INSTAGRAM_URL,
  TIKTOK_URL,
  WHATSAPP_DISPLAY,
  LANDLINE_DISPLAY,
  MAP_LINK_URL,
} from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact | Wafica Design | Wedding Planner in Beirut, Lebanon" },
      {
        name: "description",
        content:
          "Plan your wedding or event with Wafica Design. Message us on WhatsApp +961 76 996 667 or send an inquiry. Beirut, Lebanon.",
      },
      { property: "og:title", content: "Contact | Wafica Design" },
      { property: "og:description", content: "Let's plan something beautiful. Beirut, Lebanon." },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: Contact,
});

const eventTypes = ["Wedding", "Engagement", "Baby Shower", "Birthday", "Other"];

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div className="group relative pt-6">
      <input
        type={type}
        name={name}
        required={required}
        placeholder=" "
        className="peer w-full border-0 border-b border-taupe/50 bg-transparent pb-2 text-espresso outline-none transition-colors focus:border-gold"
      />
      <label className="pointer-events-none absolute left-0 top-6 text-taupe transition-all duration-300 peer-focus:top-0 peer-focus:text-[12px] peer-focus:uppercase peer-focus:tracking-[2px] peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[12px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[2px] peer-[:not(:placeholder-shown)]:text-taupe">
        {label}
      </label>
    </div>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <SiteLayout showCta={false}>
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left */}
        <div className="border-line bg-ivory px-6 pb-16 pt-32 text-espresso md:px-16 lg:col-span-5 lg:min-h-screen lg:border-r lg:pt-40">
          <p className="eyebrow">Get in Touch</p>
          <h1 className="mt-5 font-display text-[clamp(32px,4vw,52px)] leading-[1.1] text-espresso">
            Let's plan something <em className="italic text-gold">beautiful.</em>
          </h1>
          <p className="mt-7 max-w-sm text-taupe">
            Serving all of Lebanon from our studio in Beirut. Reach us directly, we reply quickly.
          </p>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message us on WhatsApp"
            className="lux-btn lux-btn-primary mt-9 w-full gap-2.5 sm:w-auto"
          >
            <WhatsAppIcon size={20} />
            Message Us on WhatsApp
          </a>

          <ul className="mt-14 space-y-10 border-t border-line pt-12">
            <li>
              <span className="eyebrow text-taupe">WhatsApp</span>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block font-sans text-lg font-light tabular-nums tracking-[0.02em] text-espresso transition-colors hover:text-gold"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li>
              <span className="eyebrow text-taupe">Landline</span>
              <p className="mt-3 font-sans text-lg font-light tabular-nums tracking-[0.02em] text-espresso">
                {LANDLINE_DISPLAY}
              </p>
            </li>
            <li>
              <span className="eyebrow text-taupe">Studio</span>
              <p className="mt-3 max-w-sm leading-relaxed text-taupe">
                Based in Beirut, designing weddings and celebrations across all of Lebanon.
              </p>
              <a
                href={MAP_LINK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="lux-link mt-5 inline-block"
              >
                Open Location on Google Maps →
              </a>
            </li>
            <li className="space-y-3 border-t border-line pt-10">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Wafica Design on Instagram"
                className="lux-link block"
              >
                Instagram @waficadesign
              </a>
              <a
                href={TIKTOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Wafica Design on TikTok"
                className="lux-link block"
              >
                TikTok @waficadesign.events
              </a>
            </li>
          </ul>

          <div className="mt-12 border-t border-line pt-10">
            <p className="eyebrow text-taupe">Studio Hours</p>
            <p className="mt-3 max-w-sm leading-relaxed text-taupe">
              Monday to Saturday, by appointment. Every inquiry is read and answered personally,
              usually within a day.
            </p>
            <p className="mt-6 font-display text-[clamp(20px,2.4vw,26px)] italic leading-snug text-espresso">
              Let's begin with a conversation.
            </p>
          </div>
        </div>




        {/* Right — form */}
        <div className="bg-ivory px-6 pb-24 pt-16 md:px-16 lg:col-span-7 lg:pt-40">
          {sent ? (
            <div className="flex min-h-[300px] flex-col justify-center">
              <p className="eyebrow">Thank you</p>
              <p className="mt-5 max-w-md font-display text-[clamp(26px,3vw,38px)] italic leading-tight text-espresso">
                We've received your note and will be in touch very soon.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="max-w-xl space-y-7">
              <Field label="Name" name="name" required />
              <Field label="Phone" name="phone" type="tel" required />
              <div className="group relative pt-6">
                <select
                  name="eventType"
                  required
                  defaultValue=""
                  className="peer w-full border-0 border-b border-taupe/50 bg-transparent pb-2 text-espresso outline-none transition-colors focus:border-gold"
                >
                  <option value="" disabled hidden></option>
                  {eventTypes.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
                <label className="pointer-events-none absolute left-0 top-0 text-[12px] uppercase tracking-[2px] text-taupe">
                  Event Type
                </label>
              </div>
              <Field label="Event Date" name="date" type="date" />
              <div className="group relative pt-6">
                <textarea
                  name="message"
                  rows={3}
                  placeholder=" "
                  className="peer w-full resize-none border-0 border-b border-taupe/50 bg-transparent pb-2 text-espresso outline-none transition-colors focus:border-gold"
                />
                <label className="pointer-events-none absolute left-0 top-6 text-taupe transition-all duration-300 peer-focus:top-0 peer-focus:text-[12px] peer-focus:uppercase peer-focus:tracking-[2px] peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[12px] peer-[:not(:placeholder-shown)]:uppercase peer-[:not(:placeholder-shown)]:tracking-[2px] peer-[:not(:placeholder-shown)]:text-taupe">
                  Tell us about your event
                </label>
              </div>

              <div className="pt-2">
                <button type="submit" className="lux-btn lux-btn-primary">
                  Send Inquiry
                </button>
                <p className="mt-5 text-[14px] text-taupe">
                  or{" "}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gold underline-offset-4 hover:underline"
                  >
                    message us directly on WhatsApp →
                  </a>
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </SiteLayout>
  );
}
