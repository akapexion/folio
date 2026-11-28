import React, { useEffect, useRef, useState, useCallback } from "react";
import {
  Download, Mail, ArrowUpRight, GraduationCap,
  Code2, Layers, Briefcase, MapPin, Building2,
} from "lucide-react";

/* ═══════════════════════════════════════════════════════════════
   FONTS
═══════════════════════════════════════════════════════════════ */
const FD = "'Syne', 'Inter', sans-serif";
const FB = "'Plus Jakarta Sans', 'Inter', sans-serif";
const FM = "'JetBrains Mono', monospace";

/* ═══════════════════════════════════════════════════════════════
   DATA (Verified from Resume)
═══════════════════════════════════════════════════════════════ */
const EXPERIENCE = [
  {
    id: "mhs",
    role: "Full Stack Engineer",
    company: "MHS Corporation",
    period: "Aug 2026 – Present",
    current: true,
    bullets: [
      "Developing full-stack web applications using MERN & PHP / Laravel",
      "Designing REST APIs, backend services, and database integrations",
      "Handling cross-stack debugging and performance optimization",
    ],
    stack: ["MongoDB", "Express", "React", "Node.js", "PHP", "Laravel"],
  },
  {
    id: "aptech",
    role: "Associate Faculty Member",
    company: "Aptech Learning — Shahrah-e-Faisal",
    period: "Jun 2024 – Present",
    current: true,
    bullets: [
      "Teaching MERN stack and Laravel full-stack development",
      "Leading practical lab sessions and project-based coursework",
      "Mentoring students on architecture, Git workflows, and debugging",
    ],
    stack: ["MERN Stack", "PHP", "Laravel", "MySQL"],
  },
  {
    id: "tgt",
    role: "Software Engineer",
    company: "Time Global Tech",
    period: "Nov 2023 – Jun 2024",
    current: false,
    bullets: [
      "Built and maintained full-stack MERN applications",
      "Implemented responsive UI components and backend APIs",
      "Delivered production features for client software projects",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
  },
  {
    id: "hebe",
    role: "PHP Developer",
    company: "Hebe Inc",
    period: "Feb 2023 – Oct 2023",
    current: false,
    bullets: [
      "Developed and maintained PHP web applications",
      "Built backend business logic, MySQL schemas, and API integrations",
      "Supported ongoing feature updates and bug fixes",
    ],
    stack: ["PHP", "MySQL", "JavaScript", "REST APIs"],
  },
];

const CERTS = [
  {
    title: "MERN Stack Development",
    issuer: "Aptech Shahrah-e-Faisal",
    focus: "MongoDB, Express.js, React.js & Node.js full-stack engineering",
    Icon: Code2,
  },
  {
    title: "Web Design & Engineering",
    issuer: "NAVTTC",
    focus: "Frontend web standards, responsive layouts & backend engineering",
    Icon: Layers,
  },
];

/* ═══════════════════════════════════════════════════════════════
   SUBTLE TILT HOOK (desktop only)
═══════════════════════════════════════════════════════════════ */
function useTilt(str = 3.5) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.innerWidth < 768) return;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const dy = ((e.clientY - r.top) / r.height - 0.5) * 2;
      el.style.transform = `perspective(1200px) rotateY(${dx * str}deg) rotateX(${-dy * str}deg)`;
      el.style.transition = "transform 0.08s linear";
      const s = el.querySelector(".ts");
      if (s) {
        s.style.background = `radial-gradient(circle at ${(dx + 1) * 50}% ${(dy + 1) * 50}%, rgba(255,255,255,0.07) 0%, transparent 60%)`;
      }
    };
    const onLeave = () => {
      el.style.transform = "perspective(1200px) rotateY(0deg) rotateX(0deg)";
      el.style.transition = "transform 0.55s cubic-bezier(0.23,1,0.32,1)";
      const s = el.querySelector(".ts");
      if (s) s.style.background = "transparent";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [str]);
  return ref;
}

/* ═══════════════════════════════════════════════════════════════
   REALISTIC FROSTED GLASS PANEL
═══════════════════════════════════════════════════════════════ */
function GlassCard({ children, style = {}, noTilt = false }) {
  const ref = useTilt(3.5);
  return (
    <div
      ref={noTilt ? undefined : ref}
      style={{
        position: "relative",
        borderRadius: 14,
        overflow: "hidden",
        background: "rgba(15, 17, 23, 0.56)",
        backdropFilter: "blur(24px) saturate(1.35)",
        WebkitBackdropFilter: "blur(24px) saturate(1.35)",
        border: "1px solid rgba(255, 255, 255, 0.11)",
        boxShadow: "0 12px 36px rgba(0, 0, 0, 0.32), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
        willChange: "transform",
        ...style,
      }}
    >
      {!noTilt && (
        <div
          className="ts"
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: 14,
            transition: "background 0.1s",
            pointerEvents: "none",
          }}
        />
      )}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SHARED UI ATOMS
═══════════════════════════════════════════════════════════════ */
const Tag = ({ children }) => (
  <span
    style={{
      display: "inline-block",
      padding: "2px 8px",
      borderRadius: 6,
      border: "1px solid rgba(255,255,255,0.1)",
      background: "rgba(255,255,255,0.05)",
      fontSize: 11,
      fontWeight: 500,
      color: "rgba(255,255,255,0.72)",
      fontFamily: FM,
    }}
  >
    {children}
  </span>
);

function ActionBtn({ href, download, children, primary = false }) {
  return (
    <a
      href={href}
      download={download || undefined}
      target={!download && href?.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        padding: "9px 16px",
        borderRadius: 10,
        fontSize: 12.5,
        fontWeight: 600,
        color: primary ? "#0b0d12" : "rgba(255,255,255,0.88)",
        textDecoration: "none",
        fontFamily: FB,
        background: primary ? "#ffffff" : "rgba(255,255,255,0.07)",
        border: primary ? "1px solid #ffffff" : "1px solid rgba(255,255,255,0.13)",
        backdropFilter: "blur(12px)",
        boxShadow: primary ? "0 4px 18px rgba(0,0,0,0.22)" : "none",
        transition: "transform 0.18s ease, background 0.18s ease, opacity 0.18s ease",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-1px)";
        if (!primary) e.currentTarget.style.background = "rgba(255,255,255,0.13)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        if (!primary) e.currentTarget.style.background = "rgba(255,255,255,0.07)";
      }}
    >
      {children}
    </a>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SECTION 1 — HERO
═══════════════════════════════════════════════════════════════ */
function HeroSection() {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        padding: "clamp(16px, 2.5vh, 32px) clamp(20px, 6vw, 80px)",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          margin: "auto 0",
          maxWidth: 880,
          width: "100%",
          alignSelf: "center",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(14px, 2vh, 22px)",
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            fontFamily: FM,
            fontSize: "clamp(10.5px, 0.9vw, 12px)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.62)",
          }}
        >
          <MapPin size={13} color="rgba(255,255,255,0.65)" />
          <span>Karachi, Pakistan</span>
          <span style={{ color: "rgba(255,255,255,0.28)" }}>·</span>
          <span>Full Stack Engineer</span>
        </div>

        {/* Name & Title */}
        <div>
          <h1
            style={{
              margin: 0,
              fontFamily: FD,
              fontWeight: 800,
              fontSize: "clamp(40px, 6.2vw, 76px)",
              letterSpacing: "-0.03em",
              lineHeight: 0.98,
              color: "#ffffff",
              textShadow: "0 2px 24px rgba(0,0,0,0.28)",
            }}
          >
            Asad Khan
          </h1>
          <p
            style={{
              margin: "10px 0 0",
              fontFamily: FB,
              fontSize: "clamp(14px, 1.4vw, 17px)",
              fontWeight: 500,
              color: "rgba(255,255,255,0.76)",
              letterSpacing: "-0.01em",
            }}
          >
            MERN Stack &amp; PHP / Laravel Developer
          </p>
        </div>

        {/* Editorial Bio + Current Roles Card */}
        <GlassCard style={{ maxWidth: 740 }}>
          <div
            style={{
              padding: "clamp(16px, 2vw, 24px)",
              display: "flex",
              flexDirection: "column",
              gap: 16,
            }}
          >
            <p
              style={{
                margin: 0,
                fontFamily: FB,
                fontSize: "clamp(13px, 1.15vw, 14.5px)",
                lineHeight: 1.7,
                color: "rgba(255,255,255,0.82)",
              }}
            >
              Software engineer with 3+ years of experience building production web applications,
              REST APIs, and database-driven systems. Focused on clean architecture across the MERN
              stack and PHP / Laravel.
            </p>

            <div
              style={{
                height: 1,
                background: "rgba(255,255,255,0.08)",
              }}
            />

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                gap: 12,
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <Building2 size={15} color="rgba(255,255,255,0.55)" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: FB, fontSize: 12.5, fontWeight: 600, color: "#fff" }}>
                    MHS Corporation
                  </div>
                  <div style={{ fontFamily: FB, fontSize: 11.5, color: "rgba(255,255,255,0.52)", marginTop: 1 }}>
                    Full Stack Engineer · Current
                  </div>
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                <Briefcase size={15} color="rgba(255,255,255,0.55)" style={{ marginTop: 2, flexShrink: 0 }} />
                <div>
                  <div style={{ fontFamily: FB, fontSize: 12.5, fontWeight: 600, color: "#fff" }}>
                    Aptech Learning
                  </div>
                  <div style={{ fontFamily: FB, fontSize: 11.5, color: "rgba(255,255,255,0.52)", marginTop: 1 }}>
                    Associate Faculty · Current
                  </div>
                </div>
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Actions */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <ActionBtn href="/Asad_Khan_Resume.pdf" download primary>
            <Download size={14} />
            Download Resume
          </ActionBtn>
          <ActionBtn href="mailto:asadklm30@gmail.com">
            <Mail size={14} />
            asadklm30@gmail.com
          </ActionBtn>
          <ActionBtn href="https://github.com/akapexion">
            <Code2 size={14} />
            GitHub
            <ArrowUpRight size={12} />
          </ActionBtn>
          <ActionBtn href="https://linkedin.com/in/asadklm">
            <Briefcase size={14} />
            LinkedIn
            <ArrowUpRight size={12} />
          </ActionBtn>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SECTION 2 — EXPERIENCE
═══════════════════════════════════════════════════════════════ */
function ExperienceSection() {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        padding: "clamp(16px, 2.5vh, 32px) clamp(20px, 6vw, 80px)",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          margin: "auto 0",
          maxWidth: 960,
          width: "100%",
          alignSelf: "center",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(12px, 1.8vh, 18px)",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 8 }}>
          <div>
            <div
              style={{
                fontFamily: FM,
                fontSize: 11,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.52)",
                marginBottom: 4,
              }}
            >
              Work History
            </div>
            <h2
              style={{
                margin: 0,
                fontFamily: FD,
                fontWeight: 800,
                fontSize: "clamp(22px, 2.8vw, 36px)",
                color: "#ffffff",
                letterSpacing: "-0.025em",
                lineHeight: 1.08,
              }}
            >
              Experience
            </h2>
          </div>
          <span style={{ fontFamily: FM, fontSize: 11.5, color: "rgba(255,255,255,0.48)" }}>
            2023 – Present
          </span>
        </div>

        {/* 2x2 Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(clamp(260px, 36vw, 420px), 1fr))",
            gap: "clamp(10px, 1.3vw, 14px)",
          }}
        >
          {EXPERIENCE.map((exp) => (
            <GlassCard key={exp.id}>
              <div
                style={{
                  padding: "clamp(13px, 1.5vw, 18px)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 9,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                  <div>
                    <div
                      style={{
                        fontFamily: FD,
                        fontSize: "clamp(13.5px, 1.15vw, 15px)",
                        fontWeight: 700,
                        color: "#ffffff",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {exp.role}
                    </div>
                    <div
                      style={{
                        fontFamily: FB,
                        fontSize: "clamp(11.5px, 0.95vw, 12.5px)",
                        fontWeight: 600,
                        color: "rgba(255,255,255,0.68)",
                        marginTop: 2,
                      }}
                    >
                      {exp.company}
                    </div>
                  </div>
                  <span
                    style={{
                      fontSize: 10.5,
                      fontFamily: FM,
                      color: exp.current ? "#e2e8f0" : "rgba(255,255,255,0.45)",
                      background: exp.current ? "rgba(255,255,255,0.1)" : "transparent",
                      border: exp.current ? "1px solid rgba(255,255,255,0.15)" : "1px solid transparent",
                      padding: exp.current ? "2px 7px" : "2px 0",
                      borderRadius: 6,
                      whiteSpace: "nowrap",
                      flexShrink: 0,
                    }}
                  >
                    {exp.period}
                  </span>
                </div>

                <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 4 }}>
                  {exp.bullets.map((b) => (
                    <li
                      key={b}
                      style={{
                        display: "flex",
                        gap: 8,
                        fontFamily: FB,
                        fontSize: "clamp(11px, 0.9vw, 12px)",
                        color: "rgba(255,255,255,0.68)",
                        lineHeight: 1.48,
                      }}
                    >
                      <span
                        style={{
                          marginTop: 6,
                          width: 3,
                          height: 3,
                          borderRadius: "50%",
                          background: "rgba(255,255,255,0.45)",
                          flexShrink: 0,
                        }}
                      />
                      {b}
                    </li>
                  ))}
                </ul>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 5, marginTop: 2 }}>
                  {exp.stack.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SECTION 3 — EDUCATION
═══════════════════════════════════════════════════════════════ */
function EducationSection() {
  return (
    <section
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        padding: "clamp(16px, 2.5vh, 32px) clamp(20px, 6vw, 80px)",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          margin: "auto 0",
          maxWidth: 880,
          width: "100%",
          alignSelf: "center",
          display: "flex",
          flexDirection: "column",
          gap: "clamp(12px, 1.8vh, 18px)",
        }}
      >
        {/* Header */}
        <div>
          <div
            style={{
              fontFamily: FM,
              fontSize: 11,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.52)",
              marginBottom: 4,
            }}
          >
            Academic Background
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: FD,
              fontWeight: 800,
              fontSize: "clamp(22px, 2.8vw, 36px)",
              color: "#ffffff",
              letterSpacing: "-0.025em",
              lineHeight: 1.08,
            }}
          >
            Education &amp; Certifications
          </h2>
        </div>

        {/* Degree */}
        <GlassCard noTilt>
          <div
            style={{
              padding: "clamp(16px, 2vw, 24px)",
              display: "flex",
              gap: "clamp(12px, 1.8vw, 18px)",
              alignItems: "flex-start",
            }}
          >
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 11,
                background: "rgba(255,255,255,0.07)",
                border: "1px solid rgba(255,255,255,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <GraduationCap size={20} color="#e2e8f0" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                <div>
                  <h3
                    style={{
                      margin: 0,
                      fontFamily: FD,
                      fontSize: "clamp(15px, 1.5vw, 19px)",
                      fontWeight: 700,
                      color: "#ffffff",
                      letterSpacing: "-0.015em",
                    }}
                  >
                    BSc Computer Science
                  </h3>
                  <div
                    style={{
                      marginTop: 3,
                      fontFamily: FB,
                      fontSize: "clamp(12px, 1vw, 13.5px)",
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.7)",
                    }}
                  >
                    University of Karachi
                  </div>
                </div>
                <span
                  style={{
                    padding: "3px 10px",
                    borderRadius: 7,
                    fontFamily: FM,
                    fontSize: 11,
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    color: "rgba(255,255,255,0.62)",
                    flexShrink: 0,
                  }}
                >
                  2022 – 2024
                </span>
              </div>
              <p
                style={{
                  margin: "10px 0 0",
                  fontFamily: FB,
                  fontSize: "clamp(11.5px, 0.95vw, 13px)",
                  lineHeight: 1.65,
                  color: "rgba(255,255,255,0.62)",
                }}
              >
                Coursework covering software engineering, algorithms, data structures, database
                management systems, and computer architecture.
              </p>
            </div>
          </div>
        </GlassCard>

        {/* Certifications */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(clamp(260px, 36vw, 380px), 1fr))",
            gap: "clamp(10px, 1.3vw, 14px)",
          }}
        >
          {CERTS.map((c) => (
            <GlassCard key={c.title}>
              <div
                style={{
                  padding: "clamp(14px, 1.6vw, 18px)",
                  display: "flex",
                  gap: 13,
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <c.Icon size={17} color="#e2e8f0" />
                </div>
                <div>
                  <div style={{ fontFamily: FD, fontSize: "clamp(13px, 1.15vw, 14.5px)", fontWeight: 700, color: "#fff" }}>
                    {c.title}
                  </div>
                  <div style={{ fontFamily: FB, fontSize: "clamp(11px, 0.9vw, 12px)", fontWeight: 600, color: "rgba(255,255,255,0.62)", marginTop: 2 }}>
                    {c.issuer}
                  </div>
                  <div style={{ fontFamily: FB, fontSize: "clamp(11px, 0.9vw, 12px)", color: "rgba(255,255,255,0.52)", marginTop: 6, lineHeight: 1.5 }}>
                    {c.focus}
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>

        {/* Footer CTA */}
        <GlassCard noTilt>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 12,
              padding: "clamp(12px, 1.5vw, 16px) clamp(16px, 2vw, 22px)",
            }}
          >
            <div>
              <div style={{ fontFamily: FD, fontSize: "clamp(13.5px, 1.2vw, 15.5px)", fontWeight: 700, color: "#fff" }}>
                Asad Khan · Karachi / Remote
              </div>
              <div style={{ fontFamily: FB, fontSize: "clamp(11px, 0.9vw, 12.5px)", color: "rgba(255,255,255,0.54)", marginTop: 2 }}>
                Open to full-stack and backend engineering roles.
              </div>
            </div>
            <div style={{ display: "flex", gap: 9, flexWrap: "wrap" }}>
              <ActionBtn href="/Asad_Khan_Resume.pdf" download primary>
                <Download size={13} />
                Resume
              </ActionBtn>
              <ActionBtn href="mailto:asadklm30@gmail.com">
                <Mail size={13} />
                Email
              </ActionBtn>
            </div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════════════════
   BOTTOM SECTION SWITCHER
═══════════════════════════════════════════════════════════════ */
const NAV = ["Overview", "Experience", "Education"];

function SectionSwitcher({ activeIdx, onGo, isMobile }) {
  if (isMobile) {
    return (
      <div
        style={{
          position: "fixed",
          bottom: 98,
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          alignItems: "center",
          gap: 7,
          zIndex: 40,
          padding: "5px 12px",
          borderRadius: 999,
          background: "rgba(15, 17, 23, 0.42)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
        }}
      >
        {NAV.map((lbl, i) => {
          const active = i === activeIdx;
          return (
            <button
              key={lbl}
              type="button"
              onClick={() => onGo(i)}
              aria-label={lbl}
              style={{
                width: active ? 8 : 6,
                height: active ? 8 : 6,
                padding: 0,
                borderRadius: "50%",
                border: "none",
                cursor: "pointer",
                background: active ? "#ffffff" : "rgba(255,255,255,0.38)",
                transition: "all 0.2s ease",
              }}
            />
          );
        })}
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        bottom: 92,
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        alignItems: "center",
        gap: 4,
        zIndex: 40,
        padding: 4,
        borderRadius: 12,
        background: "rgba(15, 17, 23, 0.58)",
        backdropFilter: "blur(18px)",
        WebkitBackdropFilter: "blur(18px)",
        border: "1px solid rgba(255, 255, 255, 0.11)",
        boxShadow: "0 8px 24px rgba(0,0,0,0.28)",
      }}
    >
      {NAV.map((lbl, i) => {
        const active = i === activeIdx;
        return (
          <button
            key={lbl}
            type="button"
            onClick={() => onGo(i)}
            style={{
              padding: "5px 12px",
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              fontFamily: FB,
              fontSize: 11.5,
              fontWeight: active ? 600 : 500,
              color: active ? "#0b0d12" : "rgba(255,255,255,0.68)",
              background: active ? "rgba(255,255,255,0.92)" : "transparent",
              transition: "all 0.2s ease",
              whiteSpace: "nowrap",
            }}
          >
            {lbl}
          </button>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MAIN WALLPAPER
═══════════════════════════════════════════════════════════════ */
const SECTIONS = [
  <HeroSection key="h" />,
  <ExperienceSection key="e" />,
  <EducationSection key="ed" />,
];

export default function Wallpaper() {
  const trackRef = useRef(null);
  const scrollPos = useRef(0);
  const isAnimating = useRef(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < 768 : false
  );

  useEffect(() => {
    const onR = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", onR);
    return () => window.removeEventListener("resize", onR);
  }, []);

  const goTo = useCallback(
    (idx) => {
      const track = trackRef.current;
      if (!track || isAnimating.current) return;
      const c = Math.max(0, Math.min(SECTIONS.length - 1, idx));
      if (c === activeIdx) return;
      isAnimating.current = true;
      const target = c * window.innerWidth;
      scrollPos.current = target;
      track.scrollTo({ left: target, behavior: "smooth" });
      setActiveIdx(c);
      setTimeout(() => {
        isAnimating.current = false;
      }, 650);
    },
    [activeIdx]
  );

  /* Wheel */
  useEffect(() => {
    let acc = 0;
    const fn = (e) => {
      if (e.target.closest("[role='dialog']")) return;
      e.preventDefault();
      acc += e.deltaY;
      if (Math.abs(acc) >= 55) {
        const d = acc > 0 ? 1 : -1;
        acc = 0;
        goTo(activeIdx + d);
      }
    };
    window.addEventListener("wheel", fn, { passive: false });
    return () => window.removeEventListener("wheel", fn);
  }, [activeIdx, goTo]);

  /* Keys */
  useEffect(() => {
    const fn = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        goTo(activeIdx + 1);
      }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        goTo(activeIdx - 1);
      }
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [activeIdx, goTo]);

  /* Touch (supports horizontal iPhone page swipe) */
  useEffect(() => {
    let sx = 0;
    let sy = 0;
    const onS = (e) => {
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
    };
    const onE = (e) => {
      if (e.target.closest("[role='dialog']")) return;
      const dx = sx - e.changedTouches[0].clientX;
      const dy = sy - e.changedTouches[0].clientY;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        goTo(activeIdx + (dx > 0 ? 1 : -1));
      }
    };
    window.addEventListener("touchstart", onS, { passive: true });
    window.addEventListener("touchend", onE, { passive: true });
    return () => {
      window.removeEventListener("touchstart", onS);
      window.removeEventListener("touchend", onE);
    };
  }, [activeIdx, goTo]);

  /* Resize */
  useEffect(() => {
    const fn = () => {
      const t = trackRef.current;
      if (!t) return;
      const target = activeIdx * window.innerWidth;
      scrollPos.current = target;
      t.scrollLeft = target;
    };
    window.addEventListener("resize", fn);
    return () => window.removeEventListener("resize", fn);
  }, [activeIdx]);

  return (
    <>
      {/* Wallpaper image */}
      <div style={{ position: "fixed", inset: 0, zIndex: -10 }}>
        <img
          src="/option6.jpg"
          alt=""
          aria-hidden="true"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "initial",
            filter: "brightness(0.62) saturate(1.12)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.08) 28%, rgba(0,0,0,0.12) 72%, rgba(0,0,0,0.52) 100%)",
          }}
        />
      </div>

      {/* Horizontal track — cleared below MenuBar/Dynamic Island and above Switcher + Dock */}
      <div
        ref={trackRef}
        className="card-track"
        style={{
          position: "fixed",
          top: isMobile ? 46 : 32,
          bottom: isMobile ? 128 : 134,
          left: 0,
          right: 0,
          overflowX: "hidden",
          overflowY: "hidden",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
        }}
      >
        <div style={{ display: "flex", height: "100%", width: `${SECTIONS.length * 100}vw` }}>
          {SECTIONS.map((s, i) => (
            <div
              key={i}
              className="card-track"
              style={{
                width: "100vw",
                height: "100%",
                flexShrink: 0,
                overflowX: "hidden",
                overflowY: isMobile ? "auto" : "hidden",
                scrollbarWidth: "none",
                msOverflowStyle: "none",
              }}
            >
              {s}
            </div>
          ))}
        </div>
      </div>

      {/* Section Switcher / iOS Page Dots */}
      <SectionSwitcher activeIdx={activeIdx} onGo={goTo} isMobile={isMobile} />
    </>
  );
}
