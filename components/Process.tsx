"use client";

const steps = [
  { num: "01", title: "Register Your Profile", desc: "Fill out our comprehensive profile form or visit our office. Share your family background, preferences, and expectations." },
  { num: "02", title: "Consultation Meeting", desc: "Meet with our senior consultant for a private, confidential discussion to understand your requirements in depth." },
  { num: "03", title: "Profile Matching", desc: "Our team carefully reviews our database and presents you with suitable, verified profiles that match your criteria." },
  { num: "04", title: "Family Introduction", desc: "Meetings are arranged between families in a respectful, supervised setting — moving at your comfort and pace." },
  { num: "05", title: "Your New Beginning", desc: "Alhumdulillah — when hearts align, we celebrate your union and remain available for ongoing support." },
];

export default function Process() {
  return (
    <section id="process" style={{ padding: "7rem 0", background: "var(--burgundy)", position: "relative", overflow: "hidden" }}>
      {/* Pattern */}
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 30px, rgba(201,169,110,0.04) 30px, rgba(201,169,110,0.04) 31px)`,
      }} />
      <div style={{ position: "absolute", top: "-50%", right: "-10%", width: "600px", height: "600px", borderRadius: "50%", border: "1px solid rgba(201,169,110,0.1)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: "-30%", left: "-5%", width: "400px", height: "400px", borderRadius: "50%", border: "1px solid rgba(201,169,110,0.08)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "1.25rem" }}>
            <div style={{ width: "50px", height: "1px", background: "linear-gradient(to right, transparent, rgba(201,169,110,0.7))" }} />
            <span style={{ fontFamily: "'Cinzel', serif", fontSize: "0.65rem", letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase" }}>How It Works</span>
            <div style={{ width: "50px", height: "1px", background: "linear-gradient(to left, transparent, rgba(201,169,110,0.7))" }} />
          </div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 400, color: "white", lineHeight: 1.2 }}>
            Your Journey to <em style={{ color: "var(--gold-light)", fontStyle: "italic" }}>Nikah</em>
          </h2>
        </div>

        {/* Steps */}
        <div style={{ position: "relative" }}>
          {/* Connecting line */}
          <div style={{
            position: "absolute",
            left: "2.75rem",
            top: "2rem",
            bottom: "2rem",
            width: "1px",
            background: "linear-gradient(to bottom, transparent, rgba(201,169,110,0.4) 10%, rgba(201,169,110,0.4) 90%, transparent)",
          }} />

          <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
            {steps.map((step, i) => (
              <div key={step.num} style={{ display: "flex", gap: "3rem", alignItems: "flex-start" }}>
                {/* Number */}
                <div style={{
                  minWidth: "5.5rem",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "0.5rem",
                }}>
                  <div style={{
                    width: "3.5rem",
                    height: "3.5rem",
                    borderRadius: "50%",
                    border: "1px solid rgba(201,169,110,0.5)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "rgba(201,169,110,0.1)",
                    fontFamily: "'Cinzel', serif",
                    fontSize: "0.75rem",
                    color: "var(--gold)",
                    letterSpacing: "0.1em",
                    flexShrink: 0,
                  }}>
                    {step.num}
                  </div>
                </div>
                {/* Content */}
                <div style={{ paddingTop: "0.65rem" }}>
                  <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 500, color: "var(--gold-light)", marginBottom: "0.5rem" }}>
                    {step.title}
                  </h3>
                  <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.1rem", color: "rgba(250,247,242,0.6)", lineHeight: 1.8 }}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
