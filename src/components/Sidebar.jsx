import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiFacebook,
  FiTwitter,
  FiYoutube,
  FiLinkedin,
  FiArrowUpRight,
  FiFileText,
  FiGithub,
} from "react-icons/fi";
import { useTypingEffect } from "../hooks/useTypingEffect";
import {
  HiXMark as Hi2XMark,
  HiBars3 as Hi2Bars3,
  HiEnvelope as Hi2Envelope,
} from "react-icons/hi2";
import { useTheme } from "../context/ThemeContext";
import { useActiveSection } from "../context/ActiveSectionContext";
import { personalInfo, social } from "../data/portfolioData";
import profilePhoto from "../assets/profile_photo.png";

const MOBILE_NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "portfolio", label: "Portfolio" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

/* ── Custom Logo SVG ─────────────────────────────────────── */
function Logo() {
  return (
    <div
      style={{
        width: 46,
        height: 46,
        borderRadius: "50%",
        background: "#0c0f17",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
        border: "1.5px solid rgba(255,255,255,0.08)",
      }}
    >
      <svg
        viewBox="0 0 32 32"
        width="22"
        height="22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8 24L24 8"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M12 24L24 12"
          stroke="rgba(255,255,255,0.65)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M8 20L20 8"
          stroke="rgba(255,255,255,0.4)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

/* ── Profile Card Component ─────────────────────────────── */
export function ProfileCard({ isMobile = false }) {
  const { hoveredProject } = useActiveSection();
  const titles = ["Full Stack Engineer", ...personalInfo.titles];
  const typedName = useTypingEffect(titles, 120, 80, 2200);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  // If hoveredProject is active, render the project details view!
  if (hoveredProject) {
    return (
      <div
        className="profile-card-container"
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          minHeight: isMobile ? 620 : "100%",
          borderRadius: 32,
          overflow: "hidden",
          background: "#0d1117",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          border: "4px solid #ffffff",
          boxShadow: "0 20px 50px rgba(0, 0, 0, 0.3)",
          padding: "24px",
        }}
      >
        {/* Background Image of Project */}
        {hoveredProject.image && (
          <img
            src={hoveredProject.image}
            alt={hoveredProject.title}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              pointerEvents: "none",
              opacity: 0.25,
            }}
          />
        )}

        {/* Dark gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(12,15,23,0.95) 0%, rgba(12,15,23,0.7) 60%, rgba(12,15,23,0.4) 100%)",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />

        {/* Top Left Logo */}
        <div
          style={{ position: "relative", zIndex: 10, alignSelf: "flex-start" }}
        >
          <Logo />
        </div>

        {/* Project Metadata Contents */}
        <div
          style={{
            position: "relative",
            zIndex: 10,
            marginTop: "auto",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: "Sora",
                fontWeight: 800,
                fontSize: "clamp(26px, 3.5vw, 32px)",
                color: "#ffffff",
                lineHeight: 1.1,
                marginBottom: 10,
              }}
            >
              {hoveredProject.title}
            </h2>
            <p
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.7)",
                lineHeight: 1.6,
                fontFamily: "SF Pro Display, sans-serif",
              }}
            >
              {hoveredProject.description}
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 14,
              paddingTop: 10,
              borderTop: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.4)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  display: "block",
                  marginBottom: 4,
                  fontFamily: "Sora",
                }}
              >
                Year
              </span>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: "#ffffff",
                  fontFamily: "Sora",
                }}
              >
                {hoveredProject.year}
              </span>
            </div>

            <div>
              <span
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.4)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                  display: "block",
                  marginBottom: 4,
                  fontFamily: "Sora",
                }}
              >
                Role
              </span>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: "#ffffff",
                  fontFamily: "Sora",
                }}
              >
                {hoveredProject.role || "Lead Developer"}
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Otherwise show the normal Profile Card (designer image, bio, links)
  return (
    <div
      className="profile-card-container"
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        minHeight: isMobile ? 620 : "100%",
        borderRadius: 32,
        overflow: "hidden",
        background: "#182025",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        border: "4px solid #ffffff",
      }}
    >
      {/* Background Profile Photo */}
      <img
        src={profilePhoto}
        alt={personalInfo.name}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          pointerEvents: "none",
        }}
      />

      {/* Dark gradient overlay for typography readability */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to top, rgba(12,15,23,0.96) 0%, rgba(12,15,23,0.55) 45%, rgba(12,15,23,0.1) 75%, transparent 100%)",
          pointerEvents: "none",
          zIndex: 2,
        }}
      />

      {/* Top Left Logo */}
      <div style={{ position: "absolute", left: 20, top: 20, zIndex: 10 }}>
        <Logo />
      </div>

      {/* Top Right Social Column */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          zIndex: 10,
        }}
      >
        {[
          {
            icon: FiFacebook,
            url: "https://www.facebook.com/arunkumar.roy.52090008/",
          },
          { icon: FiGithub, url: "https://github.com/Arun-DEV-prog" },

          {
            icon: FiLinkedin,
            url: "https://www.linkedin.com/in/arunkumar-roy/",
          },
        ].map((item, idx) => (
          <a
            key={idx}
            href={item.url}
            target="_blank"
            rel="noreferrer"
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#000000",
              boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.1)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
          >
            <item.icon size={15} />
          </a>
        ))}
      </div>

      {/* Available for Work badge on desktop, inside the card */}
      {!isMobile && (
        <div
          style={{
            position: "absolute",
            top: 76,
            left: 20,
            zIndex: 10,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "rgba(255, 255, 255, 0.94)",
            color: "#111",
            padding: "6px 14px",
            borderRadius: 999,
            boxShadow: "0 20px 50px rgba(0,0,0,0.15)",
            border: "1px solid rgba(0,0,0,0.08)",
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "#22c55e",
              boxShadow: "0 0 8px rgba(34,197,94,0.35)",
            }}
          />
          <span
            style={{
              fontSize: 10,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              fontFamily: "Sora",
              whiteSpace: "nowrap",
            }}
          >
            Available for Work
          </span>
        </div>
      )}

      {/* Bottom Text and Actions */}
      <div
        style={{
          position: "relative",
          zIndex: 5,
          padding: "24px 24px",
          color: "#ffffff",
        }}
      >
        {/* Available Badge on Mobile (horizontal, sits inside the card flow) */}
        {isMobile && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "rgba(255,255,255,0.1)",
              border: "1px solid rgba(255,255,255,0.2)",
              padding: "5px 12px",
              borderRadius: 99,
              marginBottom: 12,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#22c55e",
                boxShadow: "0 0 6px #22c55e",
              }}
            />
            <span
              style={{
                fontSize: 9,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                color: "#fff",
                fontFamily: "Sora",
              }}
            >
              Available for Work
            </span>
          </div>
        )}

        {/* Typing Name */}
        <h2
          style={{
            fontFamily: "Sora",
            fontWeight: 700,
            fontSize: "clamp(20px, 3vw, 24px)",
            marginBottom: 8,
            lineHeight: 1.2,
            display: "flex",
            alignItems: "center",
          }}
        >
          {typedName}
          <span
            style={{
              display: "inline-block",
              width: 2,
              height: "0.9em",
              background: "#ffffff",
              marginLeft: 4,
              animation: "blink 0.9s step-end infinite",
            }}
          />
        </h2>

        {/* Bio */}
        <p
          style={{
            fontSize: "clamp(12px, 1.5vw, 13px)",
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.5,
            marginBottom: 20,
            maxWidth: "90%",
          }}
        >
          {personalInfo.bio}
        </p>

        {/* Buttons */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Arrow Circle */}
          <button
            onClick={scrollToContact}
            aria-label="Contact me"
            style={{
              width: 42,
              height: 42,
              borderRadius: "50%",
              background: "#22c55e",
              border: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#000000",
              cursor: "pointer",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.08) rotate(45deg)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
          >
            <FiArrowUpRight size={18} />
          </button>

          {/* Let's Talk */}
          <button
            onClick={scrollToContact}
            style={{
              padding: "0 20px",
              height: 42,
              borderRadius: 21,
              background: "#22c55e",
              border: "none",
              fontSize: 13,
              fontWeight: 700,
              color: "#000000",
              cursor: "pointer",
              fontFamily: "Sora",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "translateY(-2px)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
          >
            Let's talk
          </button>

          {/* Download CV */}
          <a
            href={personalInfo.cvUrl}
            download
            style={{
              marginLeft: "auto",
              display: "flex",
              alignItems: "center",
              gap: 6,
              fontSize: 12,
              fontWeight: 600,
              color: "rgba(255,255,255,0.85)",
              textDecoration: "none",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#ffffff")}
            onMouseLeave={(e) =>
              (e.currentTarget.style.color = "rgba(255,255,255,0.85)")
            }
          >
            <FiFileText size={15} /> Download CV
          </a>
        </div>
      </div>
    </div>
  );
}

/* ── Mobile Clock ───────────────────────────────────────── */
function MobileClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  const fmt = (d) =>
    d.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
  const fmtDate = (d) =>
    d.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
    });
  return (
    <div style={{ textAlign: "right", marginRight: 12 }}>
      <div
        style={{
          fontSize: 13,
          fontWeight: 700,
          color: "var(--text)",
          fontFamily: "Sora",
          lineHeight: 1.2,
        }}
      >
        {fmt(time)}
      </div>
      <div style={{ fontSize: 9, color: "var(--muted)", marginTop: 1 }}>
        {fmtDate(time)}
      </div>
    </div>
  );
}

/* ── Main Sidebar Export ─────────────────────────────────── */
export default function Sidebar() {
  const { theme, toggleTheme } = useTheme();
  const { activeSection, setActiveSection } = useActiveSection();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Sticky Header Bar */}
      <div
        className="mobile-header"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 64,
          padding: "0 16px",
          background: "rgba(var(--bg), 0.7)",
          backdropFilter: "blur(12px)",
          zIndex: 50,
          display: "none" /* Overridden to flex in CSS */,
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <Logo />
        <div style={{ display: "flex", alignItems: "center" }}>
          <MobileClock />
          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            style={{
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "var(--card)",
              border: "1px solid var(--border)",
              color: "var(--text)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {mobileOpen ? <Hi2XMark size={20} /> : <Hi2Bars3 size={20} />}
          </button>
        </div>
      </div>

      {/* Desktop Sidebar Layout */}
      <aside
        style={{
          position: "fixed",
          left: 24,
          top: 24,
          bottom: 24,
          width: 370,
          zIndex: 40,
          display: "none" /* Overridden to block/flex in CSS */,
        }}
        className="desktop-sidebar-container"
      >
        <ProfileCard isMobile={false} />
      </aside>

      {/* Mobile Navigation Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.6)",
              backdropFilter: "blur(6px)",
              zIndex: 55,
            }}
          />
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            style={{
              position: "fixed",
              top: 0,
              bottom: 0,
              right: 0,
              width: 280,
              background: "var(--card)",
              borderLeft: "1px solid var(--border)",
              padding: "80px 24px 40px",
              display: "flex",
              flexDirection: "column",
              zIndex: 60,
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--muted)",
                marginBottom: 16,
              }}
            >
              Menu
            </div>

            <nav
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                flexGrow: 1,
              }}
            >
              {MOBILE_NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    style={{
                      display: "block",
                      width: "100%",
                      padding: "12px 16px",
                      borderRadius: 12,
                      background: isActive
                        ? "rgba(34,197,94,0.1)"
                        : "transparent",
                      border: "none",
                      color: isActive ? "#22c55e" : "var(--text)",
                      textAlign: "left",
                      fontSize: 14,
                      fontWeight: isActive ? 700 : 500,
                      fontFamily: "Sora",
                      cursor: "pointer",
                    }}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div
              style={{
                borderTop: "1px solid var(--border)",
                paddingTop: 20,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <span style={{ fontSize: 11, color: "var(--muted)" }}>
                  Theme
                </span>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "var(--text)",
                  }}
                >
                  {theme === "dark" ? "Dark Mode" : "Light Mode"}
                </div>
              </div>
              <button
                onClick={toggleTheme}
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  border: "1px solid var(--border)",
                  background: "var(--bg-secondary)",
                  color: "var(--text)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {theme === "dark" ? "☀" : "🌙"}
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
