import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  HiAcademicCap,
  HiCodeBracket,
  HiGlobeAlt,
  HiTrophy,
  HiArrowRight,
} from "react-icons/hi2";
import { awards, personalInfo } from "../data/portfolioData";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] },
  }),
};

const highlights = [
  {
    icon: HiCodeBracket,
    label: "Clean Code",
    desc: "Maintainable, scalable architecture",
  },
  {
    icon: HiGlobeAlt,
    label: "Modern Stack",
    desc: "React, TypeScript, Node.js",
  },
  { icon: HiAcademicCap, label: "B.Sc in CSE", desc: "GSTU Gopalganj – 2027" },
  { icon: HiTrophy, label: "Awards", desc: "GSTU FEST-2027" },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <section
      id="about"
      ref={ref}
      style={{
        padding: "var(--section-py) var(--section-px)",
        position: "relative",
        overflow: "hidden",
        background: "var(--bg)",
      }}
    >
      {/* Responsive styles */}
      <style>{`
        @media (max-width: 767px) {
          #about-grid { grid-template-columns: 1fr !important; }
          #about-highlights { grid-template-columns: repeat(2, 1fr) !important; }
          #about-stats { grid-template-columns: repeat(3, 1fr) !important; }
        }
      `}</style>

      {/* Background accent */}
      <div
        style={{
          position: "absolute",
          top: "-10%",
          right: "-5%",
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
          filter: "blur(90px)",
          opacity: 0.04,
          pointerEvents: "none",
        }}
      />

      {/* Section badge */}
      <motion.div
        custom={0}
        variants={fadeUp}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        <span className="section-badge">
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: "var(--primary)",
              display: "inline-block",
            }}
          />
          About
        </span>
      </motion.div>

      {/* Main Grid */}
      <div
        id="about-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "clamp(2rem, 5vw, 5rem)",
          alignItems: "start",
        }}
      >
        {/* ── Left column ── */}
        <div>
          <motion.h2
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="section-title"
            style={{ marginBottom: "1.25rem" }}
          >
            Designing brands and websites with{" "}
            <span style={{ color: "var(--primary)" }}>clarity</span>,{" "}
            <span style={{ color: "var(--secondary)" }}>creativity</span>
          </motion.h2>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            style={{
              fontSize: "clamp(14px, 1.5vw, 16px)",
              lineHeight: 1.8,
              color: "var(--muted)",
              marginBottom: "1.25rem",
            }}
          >
            {personalInfo.bio}
          </motion.p>

          <motion.p
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            style={{
              fontSize: "clamp(14px, 1.5vw, 16px)",
              lineHeight: 1.8,
              color: "var(--muted)",
              marginBottom: "2.5rem",
            }}
          >
            Every project is approached with both strategy and style — making
            sure design isn't just good-looking, but also purposeful and
            effective. I believe great products live at the intersection of
            beautiful design and solid engineering.
          </motion.p>

          {/* Awards list */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
          >
            {awards.map((award, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 0",
                  borderBottom: "1px solid var(--border)",
                  cursor: "default",
                  transition: "background 0.2s",
                  gap: 12,
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.paddingLeft = "6px")
                }
                onMouseLeave={(e) => (e.currentTarget.style.paddingLeft = "0")}
              >
                <div>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: 14,
                      color: "var(--text)",
                      fontFamily: "Sora",
                      marginBottom: 3,
                      transition: "color 0.2s",
                    }}
                  >
                    {award.title}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>
                    {award.org}
                  </div>
                </div>
                <span
                  style={{
                    fontSize: 15,
                    fontWeight: 800,
                    color: "var(--muted)",
                    fontFamily: "Sora",
                    flexShrink: 0,
                  }}
                >
                  {award.year}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            style={{ marginTop: "2rem" }}
          >
            <a
              href="#portfolio"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("portfolio")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                fontSize: 14,
                fontWeight: 700,
                color: "var(--primary)",
                fontFamily: "Sora",
                transition: "gap 0.2s",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.gap = "14px")}
              onMouseLeave={(e) => (e.currentTarget.style.gap = "8px")}
            >
              View My Portfolio <HiArrowRight size={16} />
            </a>
          </motion.div>
        </div>

        {/* ── Right column ── */}
        <motion.div
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          style={{ display: "flex", flexDirection: "column", gap: "1rem" }}
        >
          {/* Highlight cards grid */}
          <div
            id="about-highlights"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(2, 1fr)",
              gap: "1rem",
            }}
          >
            {highlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="card"
                  style={{ padding: "20px 18px" }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 14,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "rgba(124,58,237,0.12)",
                      marginBottom: 12,
                    }}
                  >
                    <Icon size={20} style={{ color: "var(--primary)" }} />
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 14,
                      color: "var(--text)",
                      fontFamily: "Sora",
                      marginBottom: 4,
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "var(--muted)",
                      lineHeight: 1.5,
                    }}
                  >
                    {item.desc}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Availability card */}
          <motion.div
            whileHover={{ y: -3 }}
            className="card"
            style={{
              padding: "18px 20px",
              display: "flex",
              alignItems: "center",
              gap: 16,
              background: "rgba(34,197,94,0.05)",
              border: "1px solid rgba(34,197,94,0.2)",
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                background: "#4ade80",
                flexShrink: 0,
                animation: "pulseGlow 2s ease-in-out infinite",
                boxShadow: "0 0 8px rgba(74,222,128,0.6)",
              }}
            />
            <div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 14,
                  color: "#4ade80",
                  fontFamily: "Sora",
                  marginBottom: 3,
                }}
              >
                Currently Available for Projects
              </div>
              <div
                style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.5 }}
              >
                Open to full-time roles and freelance opportunities
              </div>
            </div>
          </motion.div>

          {/* Fun stat cards */}
          <div
            id="about-stats"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "1rem",
            }}
          >
            {[
              { num: "5+", label: "Years exp." },
              { num: "50+", label: "Projects" },
              { num: "100%", label: "Satisfaction" },
            ].map((s, i) => (
              <div
                key={i}
                className="card"
                style={{ padding: "18px 12px", textAlign: "center" }}
              >
                <div
                  style={{
                    fontSize: "clamp(20px, 3vw, 26px)",
                    fontWeight: 800,
                    fontFamily: "Sora",
                    color: "var(--primary)",
                    lineHeight: 1.1,
                    marginBottom: 5,
                  }}
                >
                  {s.num}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    color: "var(--muted)",
                    lineHeight: 1.4,
                  }}
                >
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}


