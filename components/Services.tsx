"use client";

const services = [
  {
    icon: "👤",
    title: "Profile Registration",
    desc: "Create your detailed matrimonial profile with our guided registration process. We gather all essential information to find your most compatible match.",
    highlight: "Free Consultation",
  },
  {
    icon: "🔍",
    title: "Personalised Matchmaking",
    desc: "Our experienced consultants personally review profiles and suggest matches based on family background, education, values, and compatibility.",
    highlight: "Human-Led Process",
  },
  {
    icon: "🛡️",
    title: "Verified & Screened",
    desc: "Every profile undergoes thorough background verification. We confirm identity, family standing, and provided details before any introduction.",
    highlight: "100% Verified",
  },
  {
    icon: "🤝",
    title: "Family Introductions",
    desc: "We facilitate formal meetings between families with full support, ensuring every introduction is conducted with dignity and Islamic values.",
    highlight: "Supervised Meetings",
  },
  {
    icon: "💬",
    title: "Ongoing Counselling",
    desc: "Our consultants remain with you throughout the process — answering questions, offering guidance, and supporting both families at every step.",
    highlight: "Dedicated Support",
  },
  {
    icon: "🌍",
    title: "Overseas Matches",
    desc: "Specialising in connecting Pakistanis abroad with compatible families back home, and facilitating matches for overseas Pakistanis worldwide.",
    highlight: "Global Network",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        padding: "7rem 0",
        background: "linear-gradient(180deg, var(--cream-dark) 0%, var(--cream) 100%)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "1.25rem" }}>
            <div style={{ width: "50px", height: "1px", background: "linear-gradient(to right, transparent, var(--gold))" }} />
            <span style={{ fontFamily: "'Cinzel', serif", fontSize: "0.65rem", letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase" }}>What We Offer</span>
            <div style={{ width: "50px", height: "1px", background: "linear-gradient(to left, transparent, var(--gold))" }} />
          </div>
          <h2 style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(2.2rem, 4vw, 3.5rem)",
            fontWeight: 400,
            color: "var(--burgundy)",
            lineHeight: 1.2,
            marginBottom: "1rem",
          }}>
            Our Distinguished Services
          </h2>
          <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.1rem", color: "var(--warm-gray)", maxWidth: "540px", margin: "0 auto", lineHeight: 1.8 }}>
            Every service we offer is designed with one goal in mind: to find you the partner you deserve.
          </p>
        </div>

        {/* Cards grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
          {services.map((s, i) => (
            <div
              key={s.title}
              style={{
                background: "white",
                padding: "2.25rem",
                borderBottom: "3px solid transparent",
                transition: "all 0.3s ease",
                cursor: "default",
                position: "relative",
                overflow: "hidden",
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.borderBottomColor = "var(--gold)";
                el.style.transform = "translateY(-5px)";
                el.style.boxShadow = "0 15px 50px rgba(92,26,46,0.12)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.borderBottomColor = "transparent";
                el.style.transform = "translateY(0)";
                el.style.boxShadow = "none";
              }}
            >
              {/* Number */}
              <div style={{
                position: "absolute",
                top: "1.25rem",
                right: "1.5rem",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "3.5rem",
                fontWeight: 600,
                color: "rgba(201,169,110,0.1)",
                lineHeight: 1,
              }}>
                {String(i + 1).padStart(2, "0")}
              </div>

              <div style={{ fontSize: "2rem", marginBottom: "1.25rem" }}>{s.icon}</div>

              <div style={{
                display: "inline-block",
                fontFamily: "'Cinzel', serif",
                fontSize: "0.55rem",
                letterSpacing: "0.15em",
                color: "var(--gold)",
                background: "rgba(201,169,110,0.1)",
                padding: "0.25rem 0.75rem",
                marginBottom: "0.75rem",
                textTransform: "uppercase",
              }}>
                {s.highlight}
              </div>

              <h3 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.4rem",
                fontWeight: 500,
                color: "var(--burgundy)",
                marginBottom: "0.75rem",
                lineHeight: 1.3,
              }}>
                {s.title}
              </h3>

              <p style={{
                fontFamily: "'EB Garamond', serif",
                fontSize: "1rem",
                color: "var(--warm-gray)",
                lineHeight: 1.8,
              }}>
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          section > div > div:last-child { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 600px) {
          section > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
