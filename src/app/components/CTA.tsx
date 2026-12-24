import { ScrollReveal } from "./ScrollReveal";
import { motion } from "motion/react";
import { Server, Lock } from "lucide-react";

const CONTACT_EMAIL = "hello@animoanimo.mx";
const DEMO_MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Demo of Animo")}`;

export function CTA() {
  return (
    <section
      id="contact"
      className="relative py-24 overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E1B4B] to-[#0F172A]"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 left-1/4 w-[500px] h-[500px] rounded-full bg-[#4F46E5]/15 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#06B6D4]/10 blur-[100px]" />
      </div>

      <div className="relative max-w-3xl mx-auto px-6 text-center">
        <ScrollReveal>
          <h2
            className="text-[36px] lg:text-[48px] font-[800] text-[#F8FAFC] mb-4 leading-tight"
            style={{ fontFamily: "Inter" }}
          >
            See what always-ready looks like
          </h2>
          <p
            className="text-[#94A3B8] text-[17px] mb-10"
            style={{ fontFamily: "Inter" }}
          >
            Book a 30-minute demo. We'll set up your standard — during the call.
          </p>

          <div className="mb-6">
            <motion.a
              href={DEMO_MAILTO}
              className="inline-block px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#4F46E5] to-[#7C3AED] text-white font-[600] shadow-lg shadow-[#4F46E5]/25"
              style={{ fontFamily: "Inter", fontSize: "15px" }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Request Demo
            </motion.a>
          </div>

          <p
            className="text-[#64748B] text-[13px] mb-10"
            style={{ fontFamily: "Inter" }}
          >
            Or reach us at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-[#06B6D4] hover:underline"
            >
              {CONTACT_EMAIL}
            </a>
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: Server, text: "Enterprise-Grade" },
              { icon: Lock, text: "Your data stays yours" },
            ].map((b) => (
              <div
                key={b.text}
                className="flex items-center gap-2 text-[#64748B] text-[13px]"
                style={{ fontFamily: "Inter" }}
              >
                <b.icon size={14} />
                <span>{b.text}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
