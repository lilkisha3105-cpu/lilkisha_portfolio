import type { ComponentType } from "react";
import { FiArrowUpRight, FiMail } from "react-icons/fi";
import { SiBehance, SiInstagram } from "react-icons/si";
import RevealText from "@/components/ui/RevealText";
import MagneticLink from "@/components/ui/MagneticLink";
import { SITE, SOCIALS } from "@/lib/data";

const ICONS: Record<string, ComponentType<{ className?: string }>> = {
  Email: FiMail,
  Instagram: SiInstagram,
  Behance: SiBehance,
};

export default function Contact() {
  const year = new Date().getFullYear();

  return (
    <section
      id="contact"
      aria-label="Contact"
      className="border-t border-line px-6 py-28 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-content">
        <RevealText
          as="h2"
          lines={["Let's make", "something worth", "watching."]}
          className="font-display text-section-fluid font-light leading-[1.05]"
        />

        <div className="mt-20 flex flex-col divide-y divide-line border-y border-line md:mt-28">
          {SOCIALS.map((social) => {
            const Icon = ICONS[social.label] ?? FiArrowUpRight;
            return (
              <MagneticLink
                key={social.label}
                href={social.href}
                external={social.label !== "Email"}
                cursorLabel={social.label}
                className="group flex items-center justify-between py-6 md:py-8"
              >
                <span className="flex items-center gap-4 font-display text-2xl font-light text-paper transition-colors duration-300 group-hover:text-smoke md:text-4xl">
                  <Icon className="h-5 w-5 shrink-0 text-smoke" aria-hidden="true" />
                  {social.label}
                </span>
                <span className="flex items-center gap-3 font-mono text-xs text-smoke md:text-sm">
                  {social.handle}
                  <FiArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                </span>
              </MagneticLink>
            );
          })}
        </div>

        <div className="mt-16 flex flex-col justify-between gap-4 font-mono text-[10px] uppercase tracking-widest2 text-smoke md:flex-row md:mt-24">
          <span>
            © {year} {SITE.name}. All rights reserved.
          </span>
          <span>{SITE.role}</span>
        </div>
      </div>
    </section>
  );
}
