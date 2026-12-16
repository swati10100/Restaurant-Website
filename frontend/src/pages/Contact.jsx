import { useState } from "react";
import Reveal from "../components/Reveal";
import { restaurant } from "../../../backend/data/restaurant";
import "./Contact.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.address)}`;

const faqs = [
  { q: "How do I place an order?", a: "Open the Menu, choose a dish, add it to your cart and go to checkout. You can also tap Order Now on any dish." },
  { q: "Where can I see my past orders?", a: "Log in to your account and open My Orders from the account menu at the top of the page." },
  { q: "I have a problem with my order. What should I do?", a: "Call us or send a message using the form above, and mention what went wrong. We will sort it out quickly." },
];

const emptyForm = { name: "", email: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Request failed");

      setForm(emptyForm);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <main className="contact">
      <section className="contact-hero">
        <Reveal>
          <p className="contact-eyebrow">Contact</p>
          <h1>We’d love to hear from you.</h1>
          <p className="contact-lead">
            Questions, feedback or a table booking? Reach out and we’ll reply soon.
          </p>
          <div className="quick-actions">
            <a className="qa-primary" href={`tel:${restaurant.phoneLink}`}>Call us</a>
            <a href={`https://wa.me/${restaurant.phoneLink.replace("+", "")}`} target="_blank" rel="noreferrer">WhatsApp</a>
            <a href={mapsLink} target="_blank" rel="noreferrer">Get directions</a>
          </div>
        </Reveal>
      </section>

      <section className="contact-body">
        <div className="contact-left">
          <Reveal className="contact-info">
            <div className="info-item">
              <span>Visit us</span>
              <p>{restaurant.address}</p>
            </div>
            <div className="info-item">
              <span>Call us</span>
              <a href={`tel:${restaurant.phoneLink}`}>{restaurant.phone}</a>
            </div>
            <div className="info-item">
              <span>Email us</span>
              <a href={`mailto:${restaurant.email}`}>{restaurant.email}</a>
            </div>
          </Reveal>

          <Reveal className="hours-card" delay={120}>
            <h2>Opening hours</h2>
            {restaurant.hours.map(([days, time]) => (
              <div className="hours-row" key={days}>
                <span>{days}</span>
                <strong>{time}</strong>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal className="contact-card" delay={150}>
          {status === "success" ? (
            <div className="contact-success" role="status">
              <h2>Thank you!</h2>
              <p>Your message has been sent. We’ll get back to you shortly.</p>
              <button type="button" onClick={() => setStatus("idle")}>Send another message</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Send a message</h2>

              <label>
                Your name
                <input name="name" type="text" autoComplete="name" required value={form.name} onChange={handleChange} />
              </label>

              <label>
                Email
                <input name="email" type="email" autoComplete="email" required value={form.email} onChange={handleChange} />
              </label>

              <label>
                Message
                <textarea name="message" rows="5" required value={form.message} onChange={handleChange} />
              </label>

              {status === "error" && (
                <p className="contact-error" role="alert">
                  Couldn’t send your message. Please try again or call us.
                </p>
              )}

              <button type="submit" disabled={status === "sending"}>
                {status === "sending" ? (<><span className="spinner" aria-hidden="true" /> Sending...</>) : "Send message"}
              </button>
            </form>
          )}
        </Reveal>
      </section>

      <section className="contact-faq">
        <Reveal as="h2">Good to know</Reveal>
        {faqs.map((f, i) => (
          <Reveal key={f.q} delay={i * 80}>
            <details>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          </Reveal>
        ))}
      </section>
    </main>
  );
};

export default Contact;