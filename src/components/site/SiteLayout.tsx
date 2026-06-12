import { useEffect, type ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { CTABand } from "./CTABand";
import { FloatingWhatsApp } from "./FloatingWhatsApp";

interface SiteLayoutProps {
  children: ReactNode;
  heroDark?: boolean;
  showCta?: boolean;
}

export function SiteLayout({ children, heroDark = false, showCta = true }: SiteLayoutProps) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-ivory">
      <Nav heroDark={heroDark} />
      <main className="flex-1">{children}</main>
      {showCta && <CTABand />}
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
