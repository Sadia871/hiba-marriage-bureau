"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleParallax = () => {
      if (heroRef.current) {
        const scrolled = window.pageYOffset;
        const parallaxEl = heroRef.current.querySelector(".parallax-bg") as HTMLElement;
        if (parallaxEl) {
          parallaxEl.style.transform = `translateY(${scrolled * 0.4}px)`;
        }
      }
    };
    window.addEventListener("scroll", handleParallax);
    return () => window.removeEventListener("scroll", handleParallax);
  }, []);

  return (
    <section
      ref={heroRef}
      style={{
        minHeight: "100vh",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
      }}
    >
      {/* Background */}
      <div
        className="parallax-bg"
        style={{
          position: "absolute",
          inset: "-20%",
          background: `
            radial-gradient(ellipse at 20% 50%, rgba(92,26,46,0.9) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(139,105,20,0.4) 0%, transparent 50%),
            linear-gradient(135deg, #1C1410 0%, #3D1520 40%, #5C1A2E 70%, #2A0F1A 100%)
          `,
        }}
      />

      {/* Geometric ornamental pattern */}
      <div style={{
        position: "absolute",
        inset: 0,
        backgroundImage: `
          repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(201,169,110,0.03) 40px, rgba(201,169,110,0.03) 41px),
          repeating-linear-gradient(-45deg, transparent, transparent 40px, rgba(201,169,110,0.03) 40px, rgba(201,169,110,0.03) 41px)
        `,
      }} />

      {/* Large decorative circle */}
      <div style={{
        position: "absolute",
        right: "-5%",
        top: "50%",
        transform: "translateY(-50%)",
        width: "55vw",
        height: "55vw",
        borderRadius: "50%",
        border: "1px solid rgba(201,169,110,0.15)",
        pointerEvents: "none",
      }} />
      <div style={{
        position: "absolute",
        right: "2%",
        top: "50%",
        transform: "translateY(-50%)",
        width: "42vw",
        height: "42vw",
        borderRadius: "50%",
        border: "1px solid rgba(201,169,110,0.1)",
        pointerEvents: "none",
      }} />

      {/* Floral/ornamental right side element */}
      <div style={{
        position: "absolute",
        right: "5%",
        top: "50%",
        transform: "translateY(-50%)",
        width: "38vw",
        height: "38vw",
        maxWidth: "550px",
        maxHeight: "550px",
        borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(201,169,110,0.12) 0%, rgba(92,26,46,0.2) 50%, transparent 70%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "12rem",
        opacity: 0.5,
      }}>
        <span style={{ filter: "sepia(1) saturate(0.3)", userSelect: "none" }}>🌸</span>
      </div>

      {/* Content */}
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "0 2rem",
        paddingTop: "6rem",
        position: "relative",
        zIndex: 10,
        width: "100%",
      }}>
        <div style={{ maxWidth: "620px" }}>
          {/* Tag */}
          <div style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "2rem",
            animation: "fadeUp 0.8s ease forwards",
          }}>
            <div style={{ width: "40px", height: "1px", background: "var(--gold)", opacity: 0.7 }} />
            <span style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "0.65rem",
              letterSpacing: "0.3em",
              color: "var(--gold-light)",
              textTransform: "uppercase",
            }}>
              Trusted Since 2005
            </span>
            <div style={{ width: "40px", height: "1px", background: "var(--gold)", opacity: 0.7 }} />
          </div>

          {/* Headline */}
          <h1 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(3rem, 6vw, 5.5rem)",
            fontWeight: 300,
            lineHeight: 1.1,
            color: "white",
            marginBottom: "1.5rem",
            animation: "fadeUp 0.8s ease 0.2s forwards",
            opacity: 0,
          }}>
            Where Two<br />
            <em style={{ fontStyle: "italic", color: "var(--gold-light)" }}>Souls</em>{" "}
            <span style={{ fontWeight: 500 }}>Find</span><br />
            Their Destiny
          </h1>

          {/* Gold ornament */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1.75rem",
            animation: "fadeUp 0.8s ease 0.35s forwards",
            opacity: 0,
          }}>
            <div style={{ width: "60px", height: "1px", background: "linear-gradient(to right, transparent, var(--gold))" }} />
            <span style={{ color: "var(--gold)", fontSize: "0.75rem" }}>✦</span>
            <div style={{ width: "60px", height: "1px", background: "linear-gradient(to left, transparent, var(--gold))" }} />
          </div>

          {/* Description */}
          <p style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: "1.2rem",
            lineHeight: 1.8,
            color: "rgba(250,247,242,0.7)",
            marginBottom: "2.5rem",
            animation: "fadeUp 0.8s ease 0.45s forwards",
            opacity: 0,
          }}>
            Pakistan's most distinguished matrimonial service, uniting families of honour and character. 
            We understand that marriage is the most sacred bond — and we take that responsibility seriously.
          </p>

          {/* CTAs */}
          <div style={{
            display: "flex",
            gap: "1rem",
            flexWrap: "wrap",
            animation: "fadeUp 0.8s ease 0.55s forwards",
            opacity: 0,
          }}>
            <Link
              href="#contact"
              style={{
                background: "linear-gradient(135deg, var(--gold-dark), var(--gold))",
                color: "white",
                fontFamily: "'Cinzel', serif",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "1rem 2.25rem",
                textDecoration: "none",
                transition: "all 0.3s ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 10px 30px rgba(201,169,110,0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Begin Your Journey
            </Link>
            <Link
              href="#about"
              style={{
                background: "transparent",
                color: "var(--gold-light)",
                fontFamily: "'Cinzel', serif",
                fontSize: "0.72rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                padding: "1rem 2.25rem",
                textDecoration: "none",
                border: "1px solid rgba(201,169,110,0.5)",
                transition: "all 0.3s ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--gold)";
                e.currentTarget.style.background = "rgba(201,169,110,0.1)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(201,169,110,0.5)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              Learn More
            </Link>
          </div>

          {/* Stats row */}
          <div style={{
            display: "flex",
            gap: "3rem",
            marginTop: "4rem",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(201,169,110,0.2)",
            flexWrap: "wrap",
            animation: "fadeUp 0.8s ease 0.7s forwards",
            opacity: 0,
          }}>
            {[
              { number: "5,000+", label: "Happy Unions" },
              { number: "20+", label: "Years of Trust" },
              { number: "98%", label: "Success Rate" },
            ].map((stat) => (
              <div key={stat.label}>
                <div style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "2.2rem",
                  fontWeight: 600,
                  color: "var(--gold)",
                  lineHeight: 1,
                }}>
                  {stat.number}
                </div>
                <div style={{
                  fontFamily: "'EB Garamond', serif",
                  fontSize: "0.85rem",
                  color: "rgba(250,247,242,0.5)",
                  letterSpacing: "0.1em",
                  marginTop: "0.25rem",
                }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div style={{
        position: "absolute",
        bottom: 0,
        left: 0,
        right: 0,
        height: "150px",
        background: "linear-gradient(to top, var(--cream), transparent)",
        pointerEvents: "none",
      }} />

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
