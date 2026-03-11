"use client";

import { useState, useRef, useEffect } from "react";
import { AttributionSection } from "@/components/AttributionSection";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useInView,
} from "framer-motion";
import Link from "next/link";

type Company = {
  slug: string;
  name: string;
  batch: string;
  status: string;
  industry: string;
  summary: string;
};

type Props = {
  companies: Company[];
};

/* ─── Easing curve (typed correctly for framer-motion) ────────── */
const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ─── Animated counter ────────────────────────────────────────── */
function Counter({ to, delay = 0 }: { to: number; delay?: number }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    let start: number | null = null;
    const tick = (ts: number) => {
      if (!start) start = ts;
      const elapsed = ts - start - delay * 1000;
      if (elapsed < 0) {
        requestAnimationFrame(tick);
        return;
      }
      const p = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setN(Math.floor(eased * to));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView, to, delay]);

  return <span ref={ref}>{n}</span>;
}

/* ─── Status badge ────────────────────────────────────────────── */
const STATUS_MAP: Record<string, { bg: string; fg: string; dot: string }> = {
  inactive: { bg: "rgba(220,38,38,0.1)", fg: "#dc2626", dot: "#ef4444" },
  acquired: { bg: "rgba(5,150,105,0.1)", fg: "#059669", dot: "#10b981" },
};

function StatusBadge({ status }: { status: string }) {
  const s = STATUS_MAP[status.toLowerCase()] ?? {
    bg: "rgba(107,114,128,0.1)",
    fg: "#6b7280",
    dot: "#9ca3af",
  };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: "4px 10px",
        borderRadius: 4,
        background: s.bg,
        color: s.fg,
        fontSize: "0.7rem",
        fontWeight: 600,
        letterSpacing: "0.03em",
        textTransform: "uppercase",
        border: `1px solid ${s.fg}30`,
        whiteSpace: "nowrap",
        flexShrink: 0,
      }}
    >
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: s.dot,
          flexShrink: 0,
          boxShadow: `0 0 4px ${s.dot}60`,
        }}
      />
      {status}
    </span>
  );
}

/* ─── Company card ────────────────────────────────────────────── */
function CompanyCard({ c, i }: { c: Company; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      layout
      transition={{
        duration: 0.4,
        delay: Math.min(i * 0.032, 0.5),
        ease: EASE,
      }}
    >
      <Link
        href={`/companies/${c.slug}`}
        style={{ display: "block", textDecoration: "none" }}
      >
        <motion.article
          whileHover={{
            y: -2,
            borderColor: "#2563eb",
            boxShadow:
              "0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)",
          }}
          transition={{ duration: 0.2 }}
          style={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            background: "#ffffff",
            border: "1px solid rgba(0,0,0,0.06)",
            borderRadius: 12,
            padding: "24px",
            cursor: "pointer",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* top row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 16,
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                color: "rgba(0,0,0,0.25)",
                letterSpacing: "0.02em",
                fontFamily:
                  "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
                fontWeight: 500,
              }}
            >
              #{String(i + 1).padStart(3, "0")}
            </span>
            <StatusBadge status={c.status} />
          </div>

          {/* name */}
          <h2
            style={{
              margin: "0 0 12px",
              fontSize: "1.25rem",
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              color: "#1a1a1a",
              fontFamily:
                "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
          >
            {c.name}
          </h2>

          {/* summary */}
          <p
            style={{
              margin: "0 0 18px",
              fontSize: "0.9375rem",
              color: "#525252",
              lineHeight: 1.6,
              flex: 1,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {c.summary || "Case study coming soon."}
          </p>

          {/* footer */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              paddingTop: 14,
              borderTop: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            <div style={{ display: "flex", gap: "0 12px", flexWrap: "wrap" }}>
              {c.batch !== "—" && c.batch !== "Unknown" && (
                <span
                  style={{
                    fontSize: "0.75rem",
                    color: "#737373",
                    letterSpacing: "0.01em",
                    fontFamily:
                      "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
                  }}
                >
                  {c.batch}
                </span>
              )}
              {c.industry !== "—" &&
                c.industry !== "Unknown" &&
                c.industry !== "None" && (
                  <span
                    style={{
                      fontSize: "0.75rem",
                      color: "#737373",
                      letterSpacing: "0.01em",
                      fontFamily:
                        "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
                    }}
                  >
                    {c.industry}
                  </span>
                )}
            </div>
            <span
              style={{
                fontSize: "0.75rem",
                color: "#2563eb",
                letterSpacing: "0.02em",
                fontFamily:
                  "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
                fontWeight: 500,
              }}
            >
              Read →
            </span>
          </div>
        </motion.article>
      </Link>
    </motion.div>
  );
}

/* ─── Hero rotating word ──────────────────────────────────────── */
const WORDS = ["Failed.", "Pivoted.", "Acquired.", "Forgotten."];

function Ticker() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((n) => (n + 1) % WORDS.length), 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      style={{
        display: "inline-block",
        verticalAlign: "bottom",
        overflow: "hidden",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={i}
          initial={{ y: "105%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-105%", opacity: 0 }}
          transition={{ duration: 0.46, ease: EASE }}
          style={{ display: "inline-block", color: "#2563eb" }}
        >
          {WORDS[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/* ─── Main ────────────────────────────────────────────────────── */
export function HomeClient({ companies }: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "inactive" | "acquired">("all");

  const total = companies.length;
  const inactive = companies.filter(
    (c) => c.status.toLowerCase() === "inactive",
  ).length;
  const acquired = companies.filter(
    (c) => c.status.toLowerCase() === "acquired",
  ).length;
  const ycBacked = companies.filter(
    (c) => c.batch !== "—" && c.batch !== "Unknown",
  ).length;

  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 420], [1, 0]);
  const heroY = useTransform(scrollY, [0, 420], [0, -90]);

  const filtered = companies.filter((c) => {
    const q = search.toLowerCase();
    const matchSearch =
      q === "" ||
      c.name.toLowerCase().includes(q) ||
      c.summary.toLowerCase().includes(q) ||
      c.batch.toLowerCase().includes(q) ||
      c.industry.toLowerCase().includes(q);
    const matchFilter = filter === "all" || c.status.toLowerCase() === filter;
    return matchSearch && matchFilter;
  });

  const STATS = [
    { label: "Case Studies", value: total },
    { label: "Shut Down", value: inactive },
    { label: "Acquired", value: acquired },
    { label: "YC Backed", value: ycBacked },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#fafaf9",
        color: "#1a1a1a",
        fontFamily:
          "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* ── NAV ── */}
      <motion.nav
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.44, delay: 0.08 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          height: 56,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 clamp(16px,4vw,48px)",
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <span
          style={{
            fontSize: "0.75rem",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            color: "#737373",
            fontFamily:
              "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
            fontWeight: 500,
          }}
        >
          dead_companies
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              fontSize: "0.75rem",
              color: "#a3a3a3",
              letterSpacing: "0.02em",
              fontFamily:
                "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
            }}
          >
            {total} archived
          </span>
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#2563eb",
              boxShadow: "0 0 8px rgba(37,99,235,0.5)",
              animation: "pulse 2.6s ease-in-out infinite",
            }}
          />
        </div>
      </motion.nav>

      {/* ── HERO ── */}
      <motion.section
        style={{
          opacity: heroOpacity,
          y: heroY,
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {/* background grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), " +
              "linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 90% 80% at 50% 30%, black 20%, transparent 100%)",
            pointerEvents: "none",
          }}
        />
        {/* blue radial glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 70% 50% at 50% -10%, rgba(37,99,235,0.05) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "relative",
            maxWidth: 1160,
            margin: "0 auto",
            padding: "80px clamp(16px,4vw,48px) 80px",
          }}
        >
          {/* eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.44, delay: 0.22 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              border: "1px solid rgba(37,99,235,0.2)",
              background: "rgba(37,99,235,0.08)",
              borderRadius: 6,
              marginBottom: 24,
              fontSize: "0.75rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: "#2563eb",
              fontFamily:
                "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
              fontWeight: 500,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#2563eb",
                boxShadow: "0 0 8px rgba(37,99,235,0.6)",
                animation: "pulse 2.6s ease-in-out infinite",
              }}
            />
            {total} startups. all documented.
          </motion.div>

          {/* headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.32, ease: EASE }}
            style={{
              margin: "0 0 28px",
              fontSize: "clamp(2.5rem, 8vw, 7rem)",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              color: "#1a1a1a",
            }}
          >
            They built.
            <br />
            They burned. <Ticker />
          </motion.h1>

          {/* sub */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            style={{
              margin: "0 0 40px",
              maxWidth: "54ch",
              fontSize: "clamp(1rem, 1.2vw, 1.125rem)",
              lineHeight: 1.7,
              color: "#525252",
            }}
          >
            A curated archive of startups that raised capital, hired teams, and
            chased product‑market fit — but didn&apos;t make it. Real case
            studies. No spin.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: 0.64 }}
            style={{ display: "flex", flexWrap: "wrap", gap: 12 }}
          >
            <a
              href="#archive"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "12px 24px",
                background: "#2563eb",
                color: "white",
                borderRadius: 8,
                fontSize: "0.875rem",
                letterSpacing: "-0.01em",
                fontWeight: 600,
                textDecoration: "none",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#1d4ed8";
                e.currentTarget.style.transform = "translateY(-1px)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(37,99,235,0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#2563eb";
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Browse Archive
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2 6h8M6 2l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#attribution"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "12px 24px",
                border: "1px solid rgba(0,0,0,0.1)",
                color: "#525252",
                borderRadius: 8,
                fontSize: "0.875rem",
                fontWeight: 500,
                letterSpacing: "-0.01em",
                textDecoration: "none",
                transition: "all 0.2s",
                background: "white",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "#1a1a1a";
                e.currentTarget.style.color = "#1a1a1a";
                e.currentTarget.style.transform = "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)";
                e.currentTarget.style.color = "#525252";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Data source ↓
            </a>
          </motion.div>

          {/* stats row */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.88 }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "24px 56px",
              marginTop: 72,
              paddingTop: 36,
              borderTop: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            {STATS.map((s, idx) => (
              <div key={s.label}>
                <div
                  style={{
                    fontSize: "clamp(2rem, 4vw, 3rem)",
                    fontWeight: 700,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    color: "#1a1a1a",
                  }}
                >
                  <Counter to={s.value} delay={idx * 0.1} />
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontSize: "0.75rem",
                    letterSpacing: "0.02em",
                    textTransform: "uppercase",
                    color: "#737373",
                    fontFamily:
                      "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
                    fontWeight: 500,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.6 }}
          style={{
            position: "absolute",
            bottom: 32,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            fontSize: "0.7rem",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            color: "#a3a3a3",
            fontFamily:
              "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
            fontWeight: 500,
          }}
        >
          scroll
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{
              width: 1,
              height: 40,
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.15), transparent)",
            }}
          />
        </motion.div>
      </motion.section>

      {/* ── ARCHIVE SECTION ── */}
      <section
        id="archive"
        style={{
          borderTop: "1px solid rgba(0,0,0,0.06)",
          background: "#fafaf9",
        }}
      >
        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            padding:
              "clamp(64px,8vw,120px) clamp(16px,4vw,48px) clamp(80px,10vw,136px)",
          }}
        >
          {/* section label */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.44 }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: "10px 20px",
              marginBottom: 32,
              paddingBottom: 16,
              borderBottom: "1px solid rgba(0,0,0,0.06)",
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
                color: "#737373",
                fontFamily:
                  "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
                fontWeight: 500,
              }}
            >
              The Archive
            </span>
            <span
              style={{
                fontSize: "0.75rem",
                color: "#a3a3a3",
                letterSpacing: "0.02em",
                fontFamily:
                  "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
              }}
            >
              {filtered.length} / {total}
            </span>
          </motion.div>

          {/* search + filter bar */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.42, delay: 0.06 }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              marginBottom: 36,
              alignItems: "center",
            }}
          >
            <div style={{ flex: "1 1 260px", position: "relative" }}>
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                style={{
                  position: "absolute",
                  left: 13,
                  top: "50%",
                  transform: "translateY(-50%)",
                  color: "#a3a3a3",
                  pointerEvents: "none",
                }}
              >
                <circle
                  cx="5.5"
                  cy="5.5"
                  r="4.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M9.5 9.5L13 13"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
              </svg>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search companies, batches, industries…"
                style={{
                  width: "100%",
                  padding: "11px 14px 11px 36px",
                  background: "white",
                  border: "1px solid rgba(0,0,0,0.1)",
                  borderRadius: 8,
                  color: "#1a1a1a",
                  fontSize: "0.9375rem",
                  fontFamily:
                    "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                  outline: "none",
                  transition: "border-color 0.18s, box-shadow 0.18s",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "#2563eb";
                  e.currentTarget.style.boxShadow =
                    "0 0 0 3px rgba(37,99,235,0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
            </div>

            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {(
                [
                  { key: "all", label: `All (${total})` },
                  { key: "inactive", label: `Inactive (${inactive})` },
                  { key: "acquired", label: `Acquired (${acquired})` },
                ] as const
              ).map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setFilter(key)}
                  style={{
                    padding: "10px 16px",
                    border: `1px solid ${filter === key ? "#2563eb" : "rgba(0,0,0,0.1)"}`,
                    background:
                      filter === key ? "rgba(37,99,235,0.08)" : "white",
                    color: filter === key ? "#2563eb" : "#525252",
                    borderRadius: 8,
                    fontSize: "0.75rem",
                    letterSpacing: "0.02em",
                    cursor: "pointer",
                    transition: "all 0.15s",
                    fontFamily:
                      "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
                    fontWeight: 500,
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* cards grid */}
          <motion.div
            layout
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: 16,
            }}
          >
            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? (
                filtered.map((c, i) => <CompanyCard key={c.slug} c={c} i={i} />)
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{
                    gridColumn: "1 / -1",
                    textAlign: "center",
                    padding: "80px 0",
                    fontSize: "0.875rem",
                    letterSpacing: "0.02em",
                    color: "#a3a3a3",
                    fontFamily:
                      "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
                    fontWeight: 500,
                  }}
                >
                  No companies match &ldquo;{search}&rdquo;
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <AttributionSection total={total} />

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        input::placeholder {
          color: #a3a3a3;
        }
      `}</style>
    </div>
  );
}
