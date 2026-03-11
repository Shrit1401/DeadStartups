"use client";

import { useState, useRef, useEffect } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useInView,
  stagger,
  useAnimate,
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
  totalCompanies: number;
  inactiveCount: number;
  acquiredCount: number;
};

function AnimatedCounter({
  target,
  duration = 1.8,
}: {
  target: number;
  duration?: number;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target, duration]);

  return <span ref={ref}>{count}</span>;
}

const STATUS_COLORS: Record<string, { bg: string; text: string; dot: string }> =
  {
    inactive: {
      bg: "rgba(239,68,68,0.08)",
      text: "#f87171",
      dot: "#ef4444",
    },
    acquired: {
      bg: "rgba(34,197,94,0.08)",
      text: "#4ade80",
      dot: "#22c55e",
    },
    unknown: {
      bg: "rgba(250,204,21,0.08)",
      text: "#fbbf24",
      dot: "#f59e0b",
    },
  };

function StatusBadge({ status }: { status: string }) {
  const key = status.toLowerCase();
  const style = STATUS_COLORS[key] ?? STATUS_COLORS.unknown;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 5,
        padding: "3px 9px",
        borderRadius: 99,
        background: style.bg,
        color: style.text,
        fontSize: "0.68rem",
        fontWeight: 600,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        fontFamily: "var(--font-mono)",
        border: `1px solid ${style.dot}22`,
        whiteSpace: "nowrap",
      }}
    >
      <span
        style={{
          width: 6,
          height: 6,
          borderRadius: "50%",
          background: style.dot,
          display: "inline-block",
          flexShrink: 0,
        }}
      />
      {status}
    </span>
  );
}

function CompanyCard({ company, index }: { company: Company; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.04, 0.6),
        ease: [0.22, 1, 0.36, 1],
      }}
      layout
    >
      <Link
        href={`/companies/${company.slug}`}
        style={{ textDecoration: "none", display: "block" }}
      >
        <motion.article
          whileHover={{ y: -3, borderColor: "rgba(255,255,255,0.18)" }}
          transition={{ duration: 0.18 }}
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 12,
            padding: "20px 22px",
            cursor: "pointer",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            backdropFilter: "blur(4px)",
            WebkitBackdropFilter: "blur(4px)",
          }}
        >
          {/* Top row */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              gap: 8,
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.68rem",
                color: "rgba(255,255,255,0.25)",
                letterSpacing: "0.1em",
              }}
            >
              #{String(index + 1).padStart(3, "0")}
            </span>
            <StatusBadge status={company.status} />
          </div>

          {/* Name */}
          <h2
            style={{
              margin: 0,
              fontSize: "1.2rem",
              fontWeight: 700,
              color: "#fafafa",
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              fontFamily: "var(--font-sans)",
            }}
          >
            {company.name}
          </h2>

          {/* Summary */}
          <p
            style={{
              margin: 0,
              fontSize: "0.87rem",
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.65,
              flex: 1,
              display: "-webkit-box",
              WebkitLineClamp: 3,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {company.summary}
          </p>

          {/* Meta row */}
          <div
            style={{
              display: "flex",
              gap: "6px 14px",
              flexWrap: "wrap",
              marginTop: "auto",
              paddingTop: 8,
              borderTop: "1px solid rgba(255,255,255,0.05)",
            }}
          >
            {company.batch !== "Unknown" && (
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: "rgba(255,255,255,0.3)",
                  letterSpacing: "0.06em",
                }}
              >
                {company.batch}
              </span>
            )}
            {company.industry !== "Unknown" && company.industry !== "None" && (
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: "rgba(255,255,255,0.3)",
                  letterSpacing: "0.06em",
                }}
              >
                {company.industry}
              </span>
            )}
            <span
              style={{
                marginLeft: "auto",
                fontFamily: "var(--font-mono)",
                fontSize: "0.68rem",
                color: "rgba(255,255,255,0.18)",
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

const HERO_WORDS = ["Failed.", "Pivoted.", "Acquired.", "Gone."];

function HeroTicker() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % HERO_WORDS.length);
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      style={{
        display: "inline-block",
        position: "relative",
        overflow: "hidden",
        verticalAlign: "bottom",
        minWidth: 220,
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={index}
          initial={{ y: 48, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -48, opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          style={{
            display: "inline-block",
            color: "#ef4444",
          }}
        >
          {HERO_WORDS[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function HomeExperience({
  companies,
  totalCompanies,
  inactiveCount,
  acquiredCount,
}: Props) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "inactive" | "acquired">("all");
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 320], [1, 0]);
  const heroY = useTransform(scrollY, [0, 320], [0, -60]);

  const filtered = companies.filter((c) => {
    const matchSearch =
      search === "" ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.summary.toLowerCase().includes(search.toLowerCase()) ||
      c.batch.toLowerCase().includes(search.toLowerCase()) ||
      c.industry.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" || c.status.toLowerCase() === filter;
    return matchSearch && matchFilter;
  });

  const STATS = [
    { label: "Case Studies", value: totalCompanies },
    { label: "Shut Down", value: inactiveCount },
    { label: "Acquired", value: acquiredCount },
    {
      label: "YC Backed",
      value: companies.filter((c) => c.batch !== "Unknown").length,
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#080808",
        color: "#fafafa",
        fontFamily: "var(--font-sans)",
      }}
    >
      {/* ── NAV ── */}
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 50,
          padding: "0 32px",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(8,8,8,0.85)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.8rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.5)",
          }}
        >
          dead_companies
        </span>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "rgba(255,255,255,0.25)",
              letterSpacing: "0.08em",
            }}
          >
            {totalCompanies} archived
          </span>
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#ef4444",
              display: "inline-block",
              boxShadow: "0 0 8px #ef4444",
              animation: "pulse 2s infinite",
            }}
          />
        </div>
      </motion.nav>

      {/* ── HERO ── */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, y: heroY }}
        className="hero-section"
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 80% 60% at 50% 40%, rgba(239,68,68,0.07) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "relative",
            maxWidth: 1100,
            margin: "0 auto",
            padding: "0 32px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            minHeight: "100vh",
            textAlign: "center",
            gap: 0,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "5px 14px",
              borderRadius: 99,
              border: "1px solid rgba(239,68,68,0.25)",
              background: "rgba(239,68,68,0.06)",
              marginBottom: 32,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#ef4444",
                boxShadow: "0 0 10px #ef4444",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "#f87171",
              }}
            >
              {totalCompanies} startups documented
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              margin: "0 0 24px",
              fontSize: "clamp(3rem, 8vw, 7.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.05em",
              lineHeight: 1,
              color: "#fafafa",
            }}
          >
            They built. <br />
            They burned. <HeroTicker />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.55 }}
            style={{
              margin: "0 0 44px",
              maxWidth: "54ch",
              fontSize: "clamp(1rem, 2vw, 1.2rem)",
              color: "rgba(255,255,255,0.45)",
              lineHeight: 1.7,
            }}
          >
            A curated archive of startups that raised capital, hired teams, and
            chased product‑market fit — but didn't make it. Real case studies.
            No spin.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.7 }}
            style={{ display: "flex", gap: 12 }}
          >
            <a
              href="#archive"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "13px 28px",
                background: "#ef4444",
                color: "#fff",
                borderRadius: 8,
                fontSize: "0.95rem",
                fontWeight: 600,
                letterSpacing: "-0.01em",
                textDecoration: "none",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "#dc2626")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "#ef4444")
              }
            >
              Browse Archive
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M7 2L12 7L7 12M2 7H12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a
              href="#archive"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "13px 28px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.7)",
                borderRadius: 8,
                fontSize: "0.95rem",
                fontWeight: 500,
                textDecoration: "none",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = "rgba(255,255,255,0.09)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "rgba(255,255,255,0.05)")
              }
            >
              Learn why they failed
            </a>
          </motion.div>
        </div>

        {/* scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.6 }}
          style={{
            position: "absolute",
            bottom: 36,
            left: "50%",
            transform: "translateX(-50%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.64rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.2)",
            }}
          >
            scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
              <rect
                x="6.5"
                y="3"
                width="3"
                height="6"
                rx="1.5"
                fill="rgba(255,255,255,0.25)"
              />
              <rect
                x="0.5"
                y="0.5"
                width="15"
                height="19"
                rx="7.5"
                stroke="rgba(255,255,255,0.15)"
              />
            </svg>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* ── STATS STRIP ── */}
      <section
        id="archive"
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(255,255,255,0.02)",
          padding: "36px 32px",
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "24px 32px",
          }}
        >
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              style={{ textAlign: "center" }}
            >
              <div
                style={{
                  fontSize: "clamp(2rem, 4vw, 3rem)",
                  fontWeight: 800,
                  letterSpacing: "-0.05em",
                  color: "#fafafa",
                  lineHeight: 1,
                }}
              >
                <AnimatedCounter target={stat.value} />
              </div>
              <div
                style={{
                  marginTop: 6,
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section
        style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 32px 96px" }}
      >
        {/* Search + filter bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          style={{
            display: "flex",
            gap: 12,
            flexWrap: "wrap",
            alignItems: "center",
            marginBottom: 40,
          }}
        >
          <div
            style={{
              flex: "1 1 260px",
              position: "relative",
            }}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              style={{
                position: "absolute",
                left: 14,
                top: "50%",
                transform: "translateY(-50%)",
                color: "rgba(255,255,255,0.25)",
                pointerEvents: "none",
              }}
            >
              <circle
                cx="6.5"
                cy="6.5"
                r="5"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M10.5 10.5L14 14"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            <input
              type="text"
              placeholder="Search companies, batches, industries..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "11px 16px 11px 40px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 8,
                color: "#fafafa",
                fontSize: "0.92rem",
                outline: "none",
                fontFamily: "var(--font-sans)",
                transition: "border-color 0.15s",
              }}
              onFocus={(e) =>
                (e.currentTarget.style.borderColor = "rgba(239,68,68,0.5)")
              }
              onBlur={(e) =>
                (e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)")
              }
            />
          </div>

          {/* Filter pills */}
          <div style={{ display: "flex", gap: 8 }}>
            {(["all", "inactive", "acquired"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "9px 16px",
                  borderRadius: 8,
                  border: `1px solid ${filter === f ? "rgba(239,68,68,0.5)" : "rgba(255,255,255,0.1)"}`,
                  background:
                    filter === f
                      ? "rgba(239,68,68,0.1)"
                      : "rgba(255,255,255,0.03)",
                  color: filter === f ? "#f87171" : "rgba(255,255,255,0.45)",
                  fontSize: "0.82rem",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  textTransform: "capitalize",
                  cursor: "pointer",
                  fontFamily: "var(--font-sans)",
                  transition: "all 0.15s",
                }}
              >
                {f === "all"
                  ? `All (${totalCompanies})`
                  : f === "inactive"
                    ? `Inactive (${inactiveCount})`
                    : `Acquired (${acquiredCount})`}
              </button>
            ))}
          </div>

          {/* Result count */}
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.72rem",
              color: "rgba(255,255,255,0.25)",
              letterSpacing: "0.08em",
              marginLeft: "auto",
              flexShrink: 0,
            }}
          >
            {filtered.length} result{filtered.length !== 1 ? "s" : ""}
          </span>
        </motion.div>

        {/* Grid */}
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
              filtered.map((company, index) => (
                <CompanyCard
                  key={company.slug}
                  company={company}
                  index={index}
                />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                style={{
                  gridColumn: "1 / -1",
                  textAlign: "center",
                  padding: "64px 0",
                  color: "rgba(255,255,255,0.2)",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.85rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                No companies match "{search}"
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* ── FOOTER ── */}
      <footer
        style={{
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "32px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.2)",
          }}
        >
          dead_companies · {totalCompanies} case studies archived
        </p>
      </footer>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(0.9); }
        }
        .hero-section {
          position: relative;
          overflow: hidden;
          will-change: transform;
        }
        input::placeholder {
          color: rgba(255, 255, 255, 0.2);
        }
      `}</style>
    </div>
  );
}
