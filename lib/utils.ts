const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL ?? "";
export const media = (p: string) => (!p ? "" : /^https?:\/\//.test(p) ? p : `${BACKEND}/${p}`);
/** Admin-entered links: allow only web, mail, phone, anchor and site paths. */
export const safeHref = (h: string) => (/^(https?:\/\/|mailto:|tel:|#|\/(?!\/))/i.test(h) ? h : "#");
export const compact = (n: number) => new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }).format(n);
export const lines = (s: string) => (s ?? "").split(/\r?\n/).map((x) => x.trim()).filter(Boolean);
/** "Title|Detail" per line */
export const pairs = (s: string): [string, string][] => lines(s).map((l) => { const i = l.indexOf("|"); return i < 0 ? [l, ""] : [l.slice(0, i).trim(), l.slice(i + 1).trim()]; });
/** Paragraphs separated by a blank line */
export const paras = (s: string) => (s ?? "").split(/\r?\n\s*\r?\n/).map((x) => x.trim()).filter(Boolean);
export const csv = (s: string) => (s ?? "").split(",").map((x) => x.trim()).filter(Boolean);
export const tones = ["blue", "pink", "yellow", "mint"] as const;
