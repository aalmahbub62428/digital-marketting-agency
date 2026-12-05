"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import type { Content } from "@/lib/types";
import { media, safeHref } from "@/lib/utils";
import { Icon } from "./ui";

export default function Header({ data }: { data: Content }) {
  const s = data.settings;
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const [menu, setMenu] = useState<string | null>(null);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setStuck(y > 40));
  useEffect(() => { setOpen(false); setMenu(null); }, [path]);

  const drop = (href: string) => (href === "/services" ? data.services.map((x) => ({ key: x.id, label: x.title, sub: x.tagline, href: `/services/${x.slug}`, icon: x.icon }))
    : href === "/industries" ? data.industries.map((x) => ({ key: x.id, label: x.title, sub: x.summary, href: `/industries/${x.slug}`, icon: x.icon })) : null);
  const active = (href: string) => href !== "/" && (path === href || path.startsWith(`${href}/`));

  return (
    <>
      {s.demo_notice && <div className="demo">{s.demo_notice}</div>}
      {s.announcement && <div className="announce">{s.announcement} <Link href="/contact">{s.announcement_cta}</Link></div>}
      <header className={`header${stuck || open ? " stuck" : ""}`} onMouseLeave={() => setMenu(null)}>
        <Link className="brand" href="/">
          {s.logo ? <img src={media(s.logo)} alt={s.brand_name} /> : <><i />{s.brand_name}</>}
        </Link>
        <nav className="links" aria-label="Main">
          {data.nav_links.map((l) => {
            const items = drop(l.href);
            return (
              <div key={l.id} className="navitem" onMouseEnter={() => setMenu(items ? l.href : null)}>
                <Link href={safeHref(l.href)} className={active(l.href) ? "on" : ""} aria-haspopup={items ? "true" : undefined} onFocus={() => setMenu(items ? l.href : null)}>{l.label}{items && <em aria-hidden="true">▾</em>}</Link>
              </div>
            );
          })}
        </nav>
        <Link className="btn small" href="/contact">{s.nav_cta}</Link>
        <button className="burger" aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}><span /><span /></button>

        <AnimatePresence>
          {menu && drop(menu) && (
            <motion.div key={menu} className="mega" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.18 }}>
              <div className="mega-grid">
                {drop(menu)!.map((it, i) => (
                  <motion.div key={it.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.025 }}>
                    <Link href={it.href} className="mega-item"><b className="ico"><Icon name={it.icon} /></b><span><strong>{it.label}</strong><small>{it.sub}</small></span></Link>
                  </motion.div>
                ))}
              </div>
              <Link href={menu} className="mega-all">See everything →</Link>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {open && (
            <motion.nav className="drawer" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
              {data.nav_links.map((l, i) => (
                <motion.div key={l.id} initial={{ x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: i * 0.05 }}>
                  <Link href={safeHref(l.href)} onClick={() => setOpen(false)}>{l.label}</Link>
                </motion.div>
              ))}
              <Link className="btn" href="/contact" onClick={() => setOpen(false)}>{s.nav_cta}</Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
