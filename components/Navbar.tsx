"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#about", label: "About Us" },
    { href: "#services", label: "Services" },
    { href: "#process", label: "Our Process" },
    { href: "#testimonials", label: "Success Stories" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: "all 0.4s ease",
        background: scrolled
          ? "rgba(250,247,242,0.97)"
          : "transparent",
        borderBottom: scrolled ? "1px solid rgba(201,169,110,0.3)" : "none",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        padding: scrolled ? "0.75rem 0" : "1.25rem 0",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", flexDirection: "column", lineHeight: 1 }}>
            <span style={{
              fontFamily: "'Cinzel', serif",
              fontSize: "1.4rem",
              fontWeight: 600,
              color: "var(--burgundy)",
              letterSpacing: "0.1em",
            }}>
              HIBA
            </span>
            <span style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: "0.65rem",
              letterSpacing: "0.3em",
              color: "var(--gold)",
              textTransform: "uppercase",
            }}>
              Marriage Bureau
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }} className="hidden-mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "1rem",
                color: "var(--warm-gray)",
                textDecoration: "none",
                letterSpacing: "0.05em",
                transition: "color 0.2s ease",
                position: "relative",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--warm-gray)")}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }} className="hidden-mobile">
          <a
            href="tel:+923001234567"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              color: "var(--gold-dark)",
              fontFamily: "'Cinzel', serif",
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              textDecoration: "none",
            }}
          >
            <Phone size={14} /> +92 300 123 4567
          </a>
          <Link
            href="#contact"
            style={{
              background: "linear-gradient(135deg, #8B6914, #C9A96E)",
              color: "white",
              fontFamily: "'Cinzel', serif",
              fontSize: "0.65rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "0.6rem 1.4rem",
              textDecoration: "none",
              transition: "all 0.3s ease",
            }}
          >
            Register Now
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", color: "var(--burgundy)", display: "none" }}
          className="mobile-only"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          background: "var(--cream)",
          borderTop: "1px solid rgba(201,169,110,0.3)",
          padding: "1.5rem 2rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "1.1rem",
                color: "var(--warm-gray)",
                textDecoration: "none",
                padding: "0.5rem 0",
                borderBottom: "1px solid rgba(201,169,110,0.2)",
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setMenuOpen(false)}
            style={{
              background: "linear-gradient(135deg, #8B6914, #C9A96E)",
              color: "white",
              fontFamily: "'Cinzel', serif",
              fontSize: "0.7rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              padding: "0.8rem 1.5rem",
              textDecoration: "none",
              textAlign: "center",
              marginTop: "0.5rem",
            }}
          >
            Register Now
          </Link>
        </div>
      )}

      <style>{`
        @media (min-width: 768px) { .mobile-only { display: none !important; } }
        @media (max-width: 767px) { .hidden-mobile { display: none !important; } .mobile-only { display: block !important; } }
      `}</style>
    </nav>
  );
}
