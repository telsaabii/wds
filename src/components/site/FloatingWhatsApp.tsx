import { useEffect, useState } from "react";
import { WHATSAPP_URL } from "@/lib/site";
import { WhatsAppIcon } from "@/components/site/WhatsAppIcon";

export function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message us on WhatsApp"
      className={`fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center bg-gold text-ivory shadow-[0_4px_20px_rgba(43,33,24,0.18)] transition-all duration-500 hover:bg-gold-deep lg:hidden ${
        show ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
      style={{ borderRadius: "9999px" }}
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
