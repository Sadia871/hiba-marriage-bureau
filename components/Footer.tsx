"use client";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "#100C09", padding: "4rem 0 2rem", borderTop: "1px solid rgba(201,169,110,0.15)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "4rem", marginBottom: "3rem" }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: "1.25rem" }}>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: "1.6rem", fontWeight: 600, color: "white", letterSpacing: "0.1em" }}>HIBA</div>
              <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "0.65rem", letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase" }}>Marriage Bureau</div>
            </div>
            <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "1rem", color: "rgba(250,247,242,0.45)", lineHeight: 1.8, maxWidth: "300px" }}>
              Pakistan's most trusted matrimonial service, uniting families with dignity, faith, and care since 2005.
            </p>
            <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
              {["Facebook", "Instagram", "WhatsApp"].map((s) => (
                <a key={s} href="#" style={{ fontFamily: "'Cinzel', serif", fontSize: "0.55rem", letterSpacing: "0.15em", color: "rgba(201,169,110,0.6)", textDecoration: "none", textTransform: "uppercase", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(201,169,110,0.6)")}
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "1.25rem" }}>Navigation</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {["About Us", "Our Services", "How It Works", "Success Stories", "Contact Us"].map((l) => (
                <a key={l} href={`#${l.toLowerCase().replace(/\s/g, "-")}`} style={{ fontFamily: "'EB Garamond', serif", fontSize: "1rem", color: "rgba(250,247,242,0.45)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--gold-light)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(250,247,242,0.45)")}
                >{l}</a>
              ))}
            </div>
          </div>

          {/* Cities */}
          <div>
            <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "1.25rem" }}>We Serve</div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {["Karachi", "Lahore", "Islamabad", "Rawalpindi", "Hyderabad", "Overseas Pakistanis"].map((c) => (
                <span key={c} style={{ fontFamily: "'EB Garamond', serif", fontSize: "1rem", color: "rgba(250,247,242,0.45)" }}>{c}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ paddingTop: "2rem", borderTop: "1px solid rgba(201,169,110,0.1)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "0.85rem", color: "rgba(250,247,242,0.3)" }}>
            © {new Date().getFullYear()} Hiba Marriage Bureau. All rights reserved.
          </div>
          <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "0.85rem", color: "rgba(250,247,242,0.3)", fontStyle: "italic" }}>
            "And He is the One who created humankind from water" — Quran 25:54
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) { footer > div > div:first-child { grid-template-columns: 1fr !important; gap: 2rem !important; } }
      `}</style>
    </footer>
  );
}
