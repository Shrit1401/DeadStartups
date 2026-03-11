"use client";

import { motion } from "framer-motion";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const VP = { once: true, margin: "-60px" } as const;

export function AttributionSection({ total }: { total: number }) {
  return (
    <>
      {/* ── ATTRIBUTION BLOCK ── */}
      <section
        id="attribution"
        style={{
          position: "relative",
          borderTop: "1px solid rgba(0,0,0,0.06)",
          overflow: "hidden",
          background: "#ffffff",
        }}
      >
        {/* blue glow from bottom */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 80% 60% at 50% 110%, rgba(37,99,235,0.04) 0%, transparent 65%)",
            pointerEvents: "none",
          }}
        />

        {/* subtle grid */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(0,0,0,0.02) 1px, transparent 1px), " +
              "linear-gradient(to bottom, rgba(0,0,0,0.02) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage:
              "radial-gradient(ellipse 100% 100% at 50% 50%, black 20%, transparent 100%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            position: "relative",
            maxWidth: 1160,
            margin: "0 auto",
            padding:
              "clamp(80px,10vw,140px) clamp(16px,4vw,48px) clamp(64px,8vw,112px)",
          }}
        >
          {/* eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VP}
            transition={{ duration: 0.44, ease: EASE }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              border: "1px solid rgba(37,99,235,0.2)",
              background: "rgba(37,99,235,0.08)",
              borderRadius: 6,
              marginBottom: 32,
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
                flexShrink: 0,
              }}
            />
            Data Source & Attribution
          </motion.div>

          {/* big headline */}
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VP}
            transition={{ duration: 0.62, delay: 0.08, ease: EASE }}
            style={{
              margin: "0 0 28px",
              fontSize: "clamp(2.5rem, 6vw, 5rem)",
              fontWeight: 700,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
              color: "#1a1a1a",
              fontFamily:
                "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
          >
            Built on someone
            <br />
            else&apos;s groundwork.
          </motion.h2>

          {/* body copy */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VP}
            transition={{ duration: 0.5, delay: 0.16, ease: EASE }}
            style={{
              margin: "0 0 40px",
              maxWidth: "60ch",
              fontSize: "clamp(1rem, 1.2vw, 1.0625rem)",
              lineHeight: 1.7,
              color: "#525252",
              fontFamily:
                "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            }}
          >
            All {total} case studies on this site were originally scraped from{" "}
            <a
              href="https://startups.rip"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#2563eb",
                textDecoration: "underline",
                textDecorationColor: "rgba(37,99,235,0.3)",
                textUnderlineOffset: 2,
                transition: "text-decoration-color 0.2s",
                fontWeight: 500,
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.textDecorationColor = "#2563eb")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.textDecorationColor =
                  "rgba(37,99,235,0.3)")
              }
            >
              startups.rip
            </a>{" "}
            — a fantastic community archive of startup post-mortems. I built
            this site as a personal project while learning how to
            reverse-engineer web data and turn raw content into a clean,
            readable interface. All credit for the research and writing behind
            every case study belongs to the original authors and contributors at
            startups.rip.
          </motion.p>

          {/* link card */}
          <motion.a
            href="https://startups.rip"
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VP}
            transition={{ duration: 0.46, delay: 0.26, ease: EASE }}
            whileHover={{
              y: -3,
              borderColor: "rgba(37,99,235,0.4)",
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 20,
              padding: "22px 26px",
              background: "rgba(37,99,235,0.04)",
              border: "1px solid rgba(37,99,235,0.15)",
              borderRadius: 12,
              textDecoration: "none",
              maxWidth: 480,
              width: "100%",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {/* icon box */}
            <div
              style={{
                width: 46,
                height: 46,
                borderRadius: 8,
                background: "rgba(37,99,235,0.1)",
                border: "1px solid rgba(37,99,235,0.2)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {/* tombstone icon */}
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                style={{ color: "#2563eb" }}
              >
                <rect
                  x="4"
                  y="2"
                  width="16"
                  height="14"
                  rx="8"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M9 16v4h6v-4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9 20h6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
                <circle cx="9.5" cy="10" r="1.5" fill="currentColor" />
                <circle cx="14.5" cy="10" r="1.5" fill="currentColor" />
              </svg>
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  fontFamily:
                    "ui-sans-serif, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                  fontSize: "1.0625rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                  color: "#1a1a1a",
                  marginBottom: 4,
                }}
              >
                startups.rip
              </div>
              <div
                style={{
                  fontFamily:
                    "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
                  fontSize: "0.75rem",
                  letterSpacing: "0.01em",
                  color: "#737373",
                  fontWeight: 500,
                }}
              >
                The original startup post-mortem archive
              </div>
            </div>

            {/* arrow */}
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              style={{ color: "#2563eb", flexShrink: 0 }}
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.a>

          {/* disclaimer + source row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VP}
            transition={{ duration: 0.46, delay: 0.38, ease: EASE }}
            style={{
              marginTop: 56,
              paddingTop: 24,
              borderTop: "1px solid rgba(0,0,0,0.06)",
              display: "flex",
              flexWrap: "wrap",
              gap: "12px 36px",
              alignItems: "flex-start",
              justifyContent: "space-between",
            }}
          >
            <p
              style={{
                margin: 0,
                fontFamily:
                  "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
                fontSize: "0.75rem",
                lineHeight: 1.6,
                letterSpacing: "0.01em",
                color: "#737373",
                maxWidth: "68ch",
              }}
            >
              <span style={{ color: "#2563eb", marginRight: 6 }}>⚠</span>
              This is a personal learning project — no commercial use intended.
              If you are the owner of any content published here and would like
              it removed, please reach out.
            </p>

            <a
              href="https://startups.rip"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily:
                  "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
                fontSize: "0.75rem",
                letterSpacing: "0.02em",
                color: "#2563eb",
                textDecoration: "none",
                transition: "color 0.18s",
                flexShrink: 0,
                alignSelf: "center",
                fontWeight: 500,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1d4ed8")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#2563eb")}
            >
              startups.rip ↗
            </a>
          </motion.div>
        </div>
      </section>

      {/* ── SITE FOOTER ── */}
      <footer
        style={{
          borderTop: "1px solid rgba(0,0,0,0.06)",
          background: "#f5f5f4",
          padding: "24px clamp(16px,4vw,48px)",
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
            gap: "8px 24px",
          }}
        >
          <span
            style={{
              fontFamily:
                "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
              fontSize: "0.75rem",
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: "#a3a3a3",
              fontWeight: 500,
            }}
          >
            dead_companies
          </span>

          <span
            style={{
              fontFamily:
                "ui-monospace, 'SF Mono', Monaco, 'Cascadia Mono', monospace",
              fontSize: "0.75rem",
              letterSpacing: "0.01em",
              color: "#737373",
            }}
          >
            {total} case studies · data from{" "}
            <a
              href="https://startups.rip"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#2563eb",
                textDecoration: "none",
                transition: "color 0.18s",
                fontWeight: 500,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#1d4ed8")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#2563eb")}
            >
              startups.rip
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
