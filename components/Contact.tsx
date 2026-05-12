"use client";
import { useState } from "react";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", city: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputStyle = {
    width: "100%",
    padding: "0.875rem 1rem",
    background: "rgba(250,247,242,0.08)",
    border: "1px solid rgba(201,169,110,0.3)",
    color: "white",
    fontFamily: "'EB Garamond', serif",
    fontSize: "1rem",
    outline: "none",
    transition: "border-color 0.2s ease",
  };

  const labelStyle = {
    fontFamily: "'Cinzel', serif",
    fontSize: "0.6rem",
    letterSpacing: "0.15em",
    color: "var(--gold)",
    textTransform: "uppercase" as const,
    display: "block",
    marginBottom: "0.4rem",
  };

  return (
    <section id="contact" style={{ padding: "7rem 0", background: "var(--charcoal)", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 30px, rgba(201,169,110,0.02) 30px, rgba(201,169,110,0.02) 31px)` }} />

      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 2rem", position: "relative", zIndex: 1 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "6rem", alignItems: "start" }}>
          {/* Left: Info */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "1.5rem" }}>
              <div style={{ width: "40px", height: "1px", background: "var(--gold)", opacity: 0.6 }} />
              <span style={{ fontFamily: "'Cinzel', serif", fontSize: "0.65rem", letterSpacing: "0.3em", color: "var(--gold)", textTransform: "uppercase" }}>Get In Touch</span>
            </div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.5vw, 3rem)", fontWeight: 400, color: "white", lineHeight: 1.2, marginBottom: "1.5rem" }}>
              Begin Your<br />
              <em style={{ color: "var(--gold-light)", fontStyle: "italic" }}>Sacred Journey</em>
            </h2>
            <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.1rem", color: "rgba(250,247,242,0.6)", lineHeight: 1.8, marginBottom: "3rem" }}>
              Take the first step towards finding your life partner. Our consultants are here to guide you with 
              complete discretion and sincerity.
            </p>

            {/* Contact info */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {[
                { icon: <Phone size={16} />, label: "Call Us", val: "+92 300 123 4567" },
                { icon: <Phone size={16} />, label: "WhatsApp", val: "+92 312 987 6543" },
                { icon: <Mail size={16} />, label: "Email", val: "info@hibamarriage.com" },
                { icon: <MapPin size={16} />, label: "Office", val: "Gulshan-e-Iqbal, Karachi, Pakistan" },
                { icon: <Clock size={16} />, label: "Hours", val: "Mon–Sat: 10am – 7pm" },
              ].map((c) => (
                <div key={c.label} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <div style={{ color: "var(--gold)", marginTop: "0.1rem", flexShrink: 0 }}>{c.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'Cinzel', serif", fontSize: "0.6rem", letterSpacing: "0.15em", color: "rgba(201,169,110,0.6)", textTransform: "uppercase", marginBottom: "0.15rem" }}>{c.label}</div>
                    <div style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.05rem", color: "rgba(250,247,242,0.8)" }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div style={{ background: "rgba(255,255,255,0.04)", padding: "3rem", border: "1px solid rgba(201,169,110,0.15)" }}>
            {submitted ? (
              <div style={{ textAlign: "center", padding: "4rem 0" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>🌹</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", color: "var(--gold-light)", marginBottom: "1rem" }}>
                  JazakAllah Khair
                </h3>
                <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "1.1rem", color: "rgba(250,247,242,0.6)", lineHeight: 1.8 }}>
                  We've received your enquiry. Our consultant will contact you within 24 hours, InshaAllah.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h3 style={{ fontFamily: "'Cinzel', serif", fontSize: "0.8rem", letterSpacing: "0.2em", color: "var(--gold)", textTransform: "uppercase", marginBottom: "2rem" }}>
                  Free Registration Enquiry
                </h3>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginBottom: "1.25rem" }}>
                  <div>
                    <label style={labelStyle}>Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(201,169,110,0.3)")}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Phone / WhatsApp</label>
                    <input
                      type="tel"
                      required
                      placeholder="+92 300 000 0000"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(201,169,110,0.3)")}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginBottom: "1.25rem" }}>
                  <div>
                    <label style={labelStyle}>Email Address</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(201,169,110,0.3)")}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>City</label>
                    <input
                      type="text"
                      placeholder="Karachi, Lahore..."
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                      onBlur={(e) => (e.target.style.borderColor = "rgba(201,169,110,0.3)")}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: "1.75rem" }}>
                  <label style={labelStyle}>Your Requirements (Optional)</label>
                  <textarea
                    rows={4}
                    placeholder="Share a brief about yourself and what you're looking for..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--gold)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(201,169,110,0.3)")}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    width: "100%",
                    padding: "1rem",
                    background: "linear-gradient(135deg, var(--gold-dark), var(--gold))",
                    color: "white",
                    fontFamily: "'Cinzel', serif",
                    fontSize: "0.75rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    border: "none",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 25px rgba(201,169,110,0.4)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
                >
                  Send Enquiry — It's Free
                </button>

                <p style={{ fontFamily: "'EB Garamond', serif", fontSize: "0.85rem", color: "rgba(250,247,242,0.35)", textAlign: "center", marginTop: "1rem" }}>
                  🔒 Your information is kept strictly confidential
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          section > div > div { grid-template-columns: 1fr !important; gap: 3rem !important; }
          form > div { grid-template-columns: 1fr !important; }
        }
        input::placeholder, textarea::placeholder { color: rgba(250,247,242,0.25); }
      `}</style>
    </section>
  );
}
