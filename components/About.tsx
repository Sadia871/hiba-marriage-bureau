"use client";
export default function About() {
  return (
    <section id="about" style={{ padding: "7rem 0", background: "var(--cream)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6rem", alignItems: "center" }}>
          {/* Left: Image mosaic */}
          <div style={{ position: "relative" }}>
            <div style={{
              width: "100%",
              paddingBottom: "120%",
              background: "linear-gradient(135deg, var(--burgundy) 0%, #3D1520 100%)",
              position: "relative",
              overflow: "hidden",
            }}>
              {/* Pattern overlay */}
              <div style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(201,169,110,0.05) 20px, rgba(201,169,110,0.05) 21px)`,
              }} />
              <div style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "3rem",
                textAlign: "center",
              }}>
                <div style={{ fontSize: "5rem", marginBottom: "1.5rem", opacity: 0.9 }}>💍</div>
                <div style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "1.8rem",
                  fontWeight: 300,
                  color: "var(--gold-light)",
                  fontStyle: "italic",
                  lineHeight: 1.4,
                }}>
                  "And of His signs is that He created for you mates from among yourselves"
                </div>
                <div style={{
                  fontFamily: "'Cinzel', serif",
                  fontSize: "0.6rem",
                  letterSpacing: "0.2em",
                  color: "rgba(232,213,176,0.6)",
                  marginTop: "1rem",
                }}>
                  — QURAN 30:21
                </div>
              </div>
            </div>
            {/* Decorative corner box */}
            <div style={{
              position: "absolute",
              bottom: "-2rem",
              right: "-2rem",
              width: "160px",
              height: "160px",
              background: "var(--gold)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.25rem",
            }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "3rem", fontWeight: 600, color: "white", lineHeight: 1 }}>20</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.55rem", letterSpacing: "0.2em", color: "rgba(255,255,255,0.8)", textTransform: "uppercase" }}>Years of</div>
              <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.55rem", letterSpacing: "0.2em", color: "rgba(255,255,255,0.8)", textTransform: "uppercase" }}>Excellence</div>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ width: "40px", height: "1px", background: "var(--gold)" }} />
              <span style={{ fontFamily: "'Cinzel', serif", fontSize: "0.65rem", letterSpacing: "0.25em", color: "var(--gold)", textTransform: "uppercase" }}>
                About Hiba
              </span>
            </div>

            <h2 style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "clamp(2.2rem, 3.5vw, 3.2rem)",
              fontWeight: 400,
              lineHeight: 1.2,
              color: "var(--burgundy)",
              marginBottom: "1.5rem",
            }}>
              A Legacy of Trust,<br />
              <em style={{ fontStyle: "italic" }}>Built on Faith</em>
            </h2>

            <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.15rem", lineHeight: 1.9, color: "var(--warm-gray)", marginBottom: "1.25rem" }}>
              Founded in 2005 in Karachi, Hiba Marriage Bureau has been a guiding light for thousands of families 
              across Pakistan. We believe that marriage is not just a union of two people — it is a joining of 
              two families, two futures, and two destinies.
            </p>

            <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.15rem", lineHeight: 1.9, color: "var(--warm-gray)", marginBottom: "2.5rem" }}>
              Our team of experienced consultants work with care, discretion, and profound respect for Islamic 
              values. Every match we facilitate is approached with deep thought, thorough verification, and 
              sincere intention.
            </p>

            {/* Values */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
              {[
                { icon: "🛡️", title: "Full Discretion", desc: "Your privacy is our sacred duty" },
                { icon: "✓", title: "Verified Profiles", desc: "Every profile carefully screened" },
                { icon: "🤝", title: "Family-Focused", desc: "Guided by Islamic values & culture" },
                { icon: "💬", title: "Personal Support", desc: "Dedicated consultants throughout" },
              ].map((v) => (
                <div key={v.title} style={{
                  padding: "1.25rem",
                  borderLeft: "2px solid var(--gold)",
                  background: "rgba(201,169,110,0.05)",
                }}>
                  <div style={{ fontSize: "1.25rem", marginBottom: "0.4rem" }}>{v.icon}</div>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.65rem", letterSpacing: "0.1em", color: "var(--burgundy)", marginBottom: "0.3rem", textTransform: "uppercase" }}>{v.title}</div>
                  <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "0.9rem", color: "var(--warm-gray)" }}>{v.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 767px) {
          section > div > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  );
}
