"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type Company = {
  slug: string;
  name: string;
  batch: string;
  status: string;
  industry: string;
  summary: string;
  content: string;
};

type Props = {
  company: Company;
};

/* ─── Status badge ─────────────────────────────────────────────── */
const STATUS_MAP: Record<string, { bg: string; fg: string; dot: string }> = {
  inactive: { bg: "rgba(220,38,38,0.1)", fg: "#dc2626", dot: "#ef4444" },
  acquired: { bg: "rgba(5,150,105,0.1)", fg: "#059669", dot: "#10b981" },
};

function StatusBadge({ status }: { status: string }) {
  const s = STATUS_MAP[status.toLowerCase()] ?? {
    bg: "rgba(107,114,128,0.12)",
    fg: "#475569",
    dot: "#64748b",
  };
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        padding: "7px 14px",
        borderRadius: 8,
        background: s.bg,
        color: s.fg,
        fontSize: "0.8125rem",
        fontWeight: 700,
        letterSpacing: "0.04em",
        textTransform: "uppercase",
        border: `1.5px solid ${s.fg}40`,
        whiteSpace: "nowrap",
        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
      }}
    >
      <span
        style={{
          width: 7,
          height: 7,
          borderRadius: "50%",
          background: s.dot,
          flexShrink: 0,
          boxShadow: `0 0 8px ${s.dot}70`,
        }}
      />
      {status}
    </span>
  );
}

/* ─── Meta chip ────────────────────────────────────────────────── */
function MetaChip({ label, value }: { label: string; value: string }) {
  if (!value || value === "—" || value === "Unknown" || value === "None")
    return null;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
        padding: "8px 16px",
        background: "rgba(248, 250, 252, 0.9)",
        border: "1px solid #cbd5e1",
        borderRadius: 8,
        fontSize: "0.8125rem",
        letterSpacing: "0.01em",
        color: "#334155",
        whiteSpace: "nowrap",
        fontFamily:
          "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
        fontWeight: 600,
        boxShadow: "0 1px 2px rgba(0,0,0,0.04)",
      }}
    >
      <span style={{ color: "#94a3b8", fontWeight: 500 }}>{label}</span>
      {value}
    </span>
  );
}

/* ─── Reading progress bar ─────────────────────────────────────── */
function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });

  return (
    <motion.div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: "#2563eb",
        transformOrigin: "left",
        scaleX,
        zIndex: 100,
      }}
    />
  );
}

/* ─── Extract headings for TOC ─────────────────────────────────── */
type Heading = { id: string; text: string; level: number };

function extractHeadings(markdown: string): Heading[] {
  const lines = markdown.split("\n");
  const headings: Heading[] = [];

  for (const line of lines) {
    const m = line.match(/^(#{2,3})\s+(.+)$/);
    if (!m) continue;
    const level = m[1].length;
    const text = m[2].replace(/\[.*?\]\(.*?\)/g, "").trim();
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
    headings.push({ id, text, level });
  }

  return headings;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/* ─── TOC ──────────────────────────────────────────────────────── */
function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -70% 0px" },
    );

    headings.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav
      style={{
        position: "sticky",
        top: 80,
        maxHeight: "calc(100vh - 100px)",
        overflowY: "auto",
        paddingLeft: 20,
        borderLeft: "1px solid rgba(0,0,0,0.06)",
        alignSelf: "start",
      }}
    >
      <p
        style={{
          margin: "0 0 16px",
          fontSize: "0.75rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: "#1e293b",
          fontFamily:
            "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
          fontWeight: 700,
          paddingBottom: "12px",
          borderBottom: "2px solid #e2e8f0",
        }}
      >
        ON THIS PAGE
      </p>
      <ul
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: "flex",
          flexDirection: "column",
          gap: 2,
        }}
      >
        {headings.map(({ id, text, level }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById(id);
                if (el) {
                  el.scrollIntoView({ behavior: "smooth", block: "start" });
                }
              }}
              style={{
                display: "block",
                paddingLeft: level === 3 ? 14 : 0,
                paddingBlock: "4px",
                fontSize: level === 3 ? "0.8125rem" : "0.875rem",
                lineHeight: 1.5,
                letterSpacing: "0.01em",
                color: active === id ? "#2563eb" : "#737373",
                transition: "color 0.18s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => {
                if (active !== id) e.currentTarget.style.color = "#1a1a1a";
              }}
              onMouseLeave={(e) => {
                if (active !== id) e.currentTarget.style.color = "#737373";
              }}
            >
              {text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ─── Main component ───────────────────────────────────────────── */
export function CompanyStudy({ company }: Props) {
  const headings = extractHeadings(company.content);
  const contentRef = useRef<HTMLDivElement>(null);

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
      <ReadingProgress />

      {/* ─── NAV ─── */}
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.42 }}
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: "rgba(255,255,255,0.92)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          borderBottom: "1px solid rgba(0,0,0,0.06)",
        }}
      >
        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            padding: "0 clamp(16px,4vw,48px)",
            height: 56,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: "0.8rem",
              letterSpacing: "0.01em",
              color: "#525252",
              textDecoration: "none",
              transition: "color 0.18s",
              flexShrink: 0,
              fontFamily:
                "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
              fontWeight: 500,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#1a1a1a")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#525252")}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path
                d="M12 7H2M6 3L2 7L6 11"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Archive
          </Link>

          <span
            style={{
              fontSize: "0.75rem",
              color: "#a3a3a3",
              letterSpacing: "0.01em",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              fontFamily:
                "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
            }}
          >
            {company.name}
          </span>
        </div>
      </motion.header>

      {/* ─── HERO ─── */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        style={{
          borderBottom: "1px solid rgba(0,0,0,0.08)",
          background:
            "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(37,99,235,0.06) 0%, transparent 75%), linear-gradient(180deg, #ffffff 0%, #fafaf9 100%)",
          position: "relative",
        }}
      >
        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            padding:
              "clamp(48px,6vw,96px) clamp(16px,4vw,48px) clamp(40px,5vw,72px)",
          }}
        >
          {/* eyebrow row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "12px",
              marginBottom: 28,
            }}
          >
            <StatusBadge status={company.status} />
            <MetaChip label="Batch — " value={company.batch} />
            <MetaChip label="Industry — " value={company.industry} />
          </motion.div>

          {/* title */}
          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.58,
              delay: 0.28,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{
              margin: "0 0 24px",
              fontSize: "clamp(2.5rem, 6vw, 4.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.045em",
              lineHeight: 1.05,
              color: "#0f172a",
              background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {company.name}
          </motion.h1>

          {/* summary */}
          {company.summary && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.4 }}
              style={{
                margin: 0,
                maxWidth: "65ch",
                fontSize: "clamp(1.0625rem, 1.25vw, 1.125rem)",
                lineHeight: 1.75,
                color: "#475569",
                fontWeight: 400,
              }}
            >
              {company.summary}
            </motion.p>
          )}
        </div>
      </motion.section>

      {/* ─── BODY ─── */}
      <div
        style={{
          maxWidth: 1160,
          margin: "0 auto",
          padding:
            "clamp(56px,7vw,96px) clamp(16px,4vw,48px) clamp(80px,10vw,140px)",
          display: "grid",
          gridTemplateColumns: "minmax(0,1fr)",
          gap: 64,
          position: "relative",
        }}
        className="study-layout"
      >
        {/* prose */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          ref={contentRef}
          style={{
            minWidth: 0,
            background: "white",
            padding: "clamp(32px, 4vw, 48px)",
            borderRadius: "12px",
            border: "1px solid rgba(0,0,0,0.06)",
            boxShadow: "0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.06)",
          }}
        >
          <div className="prose">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h1: ({ children }) => {
                  const text = String(children);
                  const id = slugify(text);
                  return (
                    <h1 id={id} style={{ scrollMarginTop: 80 }}>
                      {children}
                    </h1>
                  );
                },
                h2: ({ children }) => {
                  const text = String(children);
                  const id = slugify(text);
                  return (
                    <h2 id={id} style={{ scrollMarginTop: 80 }}>
                      {children}
                    </h2>
                  );
                },
                h3: ({ children }) => {
                  const text = String(children);
                  const id = slugify(text);
                  return (
                    <h3 id={id} style={{ scrollMarginTop: 80 }}>
                      {children}
                    </h3>
                  );
                },
                a: ({ href, children }) => (
                  <a href={href} target="_blank" rel="noopener noreferrer">
                    {children}
                  </a>
                ),
              }}
            >
              {company.content}
            </ReactMarkdown>
          </div>
        </motion.div>

        {/* TOC — rendered via CSS to only show on large screens */}
        {headings.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="toc-column"
          >
            <TableOfContents headings={headings} />
          </motion.div>
        )}
      </div>

      {/* ─── FOOTER ─── */}
      <footer
        style={{
          borderTop: "1px solid rgba(0,0,0,0.08)",
          padding: "32px clamp(16px,4vw,48px)",
          background: "#f8fafc",
        }}
      >
        <div
          style={{
            maxWidth: 1160,
            margin: "0 auto",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
          }}
        >
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: "0.75rem",
              letterSpacing: "0.02em",
              color: "#737373",
              textDecoration: "none",
              transition: "color 0.18s",
              fontFamily:
                "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
              fontWeight: 500,
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#1a1a1a")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#737373")}
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <path
                d="M11 6.5H2M5.5 3L2 6.5L5.5 10"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Back to archive
          </Link>
          <span
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.02em",
              color: "#a3a3a3",
              fontFamily:
                "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
            }}
          >
            dead_companies · {company.slug}.md
          </span>
        </div>
      </footer>

      {/* ─── Layout styles ─── */}
      <style>{`
        @media (min-width: 1024px) {
          .study-layout {
            grid-template-columns: minmax(0, 1fr) 260px !important;
          }
        }
        .toc-column {
          display: none;
        }
        @media (min-width: 1024px) {
          .toc-column {
            display: block;
          }
        }
      `}</style>
    </div>
  );
}
