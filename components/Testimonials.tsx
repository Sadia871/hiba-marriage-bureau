"use client";

const testimonials = [
  {
    quote: "Hiba Marriage Bureau found us our daughter-in-law within three months. The process was dignified, transparent, and handled with such care. We are eternally grateful.",
    name: "Amjad & Shahnaz Khan",
    location: "Karachi",
    year: "2023",
  },
  {
    quote: "As an overseas Pakistani, I was worried about finding the right match. Hiba's team guided our entire family through every step. Alhumdulillah, we couldn't be happier.",
    name: "Zubair Ahmed",
    location: "United Kingdom",
    year: "2022",
  },
  {
    quote: "The discretion and professionalism of Hiba Bureau is unmatched. They truly understood what our family was looking for and delivered beyond our expectations.",
    name: "Dr. Farrukh Siddiqui",
    location: "Lahore",
    year: "2024",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" style={{ padding: "7rem 0", background: "var(--cream)" }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
        <div style={{ textAlign: "center", marginBottom: "4.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "1.25rem" }}>
            <div style={{ width: "50px", height: "1px", background: "linear-gradient(to right, transparent, var(--gold))" }} />
            <span style={{ fontFamily: "'Cinzel', serif", fontSize: "0.65rem", letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase" }}>Success Stories</span>
            <div style={{ width: "50px", height: "1px", background: "linear-gradient(to left, transparent, var(--gold))" }} />
          </div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 400, color: "var(--burgundy)", lineHeight: 1.2 }}>
            Families We've United
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.75rem" }}>
          {testimonials.map((t, i) => (
            <div
              key={i}
              style={{
                padding: "2.5rem",
                background: "white",
                borderTop: "3px solid var(--gold)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 20px 60px rgba(92,26,46,0.1)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
            >
              <div style={{ color: "var(--gold)", fontSize: "3rem", lineHeight: 0.8, marginBottom: "1.5rem", fontFamily: "serif" }}>"</div>
              <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", fontStyle: "italic", lineHeight: 1.8, color: "var(--charcoal)", marginBottom: "2rem" }}>
                {t.quote}
              </p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.7rem", color: "var(--burgundy)", letterSpacing: "0.1em" }}>{t.name}</div>
                  <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "0.85rem", color: "var(--warm-gray)", marginTop: "0.2rem" }}>{t.location}</div>
                </div>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.75rem", color: "rgba(201,169,110,0.4)", fontWeight: 600 }}>{t.year}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div style={{ marginTop: "5rem", display: "flex", justifyContent: "center", gap: "4rem", flexWrap: "wrap" }}>
          {[
            { num: "5,000+", txt: "Successful Matches" },
            { num: "20+", txt: "Years of Service" },
            { num: "All Pakistan", txt: "Coverage" },
            { num: "Overseas", txt: "Network" },
          ].map((b) => (
            <div key={b.txt} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.5rem", fontWeight: 600, color: "var(--burgundy)", lineHeight: 1 }}>{b.num}</div>
              <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "0.9rem", color: "var(--warm-gray)", marginTop: "0.3rem", letterSpacing: "0.05em" }}>{b.txt}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) { section > div > div:nth-child(2) { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
