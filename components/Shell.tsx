"use client";
import type { CSSProperties, ReactNode } from "react";
import { MotionConfig, motion, useScroll } from "motion/react";
import type { Content } from "@/lib/types";
import Header from "./Header";
import Footer from "./Footer";

export default function Shell({ data, children }: { data: Content; children: ReactNode }) {
  const s = data.settings;
  const { scrollYProgress } = useScroll();
  const theme = { "--primary": s.color_primary, "--ink": s.color_ink, "--pink": s.color_pink, "--yellow": s.color_yellow, "--mint": s.color_mint } as CSSProperties;
  const wa = (s.whatsapp ?? "").replace(/\D/g, "");
  return (
    <MotionConfig reducedMotion="user">
      <div style={theme} className="site">
        <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
        <Header data={data} />
        <main id="top">{children}</main>
        <Footer data={data} />
        {wa && (
          <motion.a className="wa" href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
            initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.2, type: "spring" }} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.92 }}>
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm5.3 14.2c-.2.6-1.300 1.200-1.800 1.200-.5.100-1 .2-3.300-.7-2.800-1.200-4.600-4-4.700-4.200-.1-.2-1.100-1.500-1.100-2.800 0-1.400.7-2 1-2.300.2-.3.500-.3.700-.3h.5c.2 0 .4 0 .6.500l.8 2c.1.200.1.400 0 .5l-.3.500-.4.400c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.100 1 2 1.300 2.300 1.400.3.100.4.100.6-.1l.8-1c.2-.3.400-.2.600-.1l1.900.9c.3.100.5.200.5.300.1.200.1.800-.1 1.400z" /></svg>
          </motion.a>
        )}
      </div>
    </MotionConfig>
  );
}
