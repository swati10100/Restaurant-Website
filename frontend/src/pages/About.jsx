import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import storyImage from "../assets/hero-food.png";
import slider1 from "../assets/slider1.png";
import slider2 from "../assets/slider2.png";
import slider3 from "../assets/slider3.png";
import slider4 from "../assets/slider4.png";
import "./About.css";

// Edit this text freely to match your restaurant
const values = [
  { title: "Fresh every day", text: "Ingredients come in fresh and every dish is prepared to order, never reheated." },
  { title: "Made with care", text: "Each recipe is cooked patiently, tasted often and plated with attention." },
  { title: "Honest food", text: "Simple, wholesome dishes with clear ingredients and fair prices." },
  { title: "Served with warmth", text: "Whether you dine in or order online, we want you to feel looked after." },
];

const steps = [
  { title: "Sourced fresh", text: "We pick ingredients that are fresh and in season." },
  { title: "Prepared to order", text: "Your dish is started only when you order it." },
  { title: "Cooked with care", text: "Our cooks watch every pan, so flavours come out right." },
  { title: "Served hot", text: "Plated carefully and brought to you at its best." },
];

const gallery = [slider1, slider2, slider3, slider4];

const About = () => {
  return (
    <main className="about">
      <section className="about-hero">
        <Reveal>
          <p className="about-eyebrow">About us</p>
          <h1>Food made the way it should be.</h1>
          <p className="about-lead">
            Fire &amp; Kitchen is built on a simple idea: good food starts with
            good ingredients and people who care.
          </p>
        </Reveal>
      </section>

      <section className="about-story">
        <Reveal>
          <img src={storyImage} alt="A freshly prepared dish from our kitchen" />
        </Reveal>
        <Reveal delay={150}>
          <h2>Our story</h2>
          <p>
            We started with one goal: to serve meals that feel homemade and taste
            unforgettable. Everything on our menu is cooked fresh in our kitchen,
            using ingredients we trust.
          </p>
          <p>
            Whether you are here for a quick bite or a long dinner with family,
            we want every plate to make you feel welcome.
          </p>
        </Reveal>
      </section>

      <section className="about-section">
        <Reveal className="section-head">
          <h2>What we stand for</h2>
          <p>Four simple promises behind every plate.</p>
        </Reveal>
        <div className="values-grid">
          {values.map((v, i) => (
            <Reveal key={v.title} className="value-card" delay={(i % 4) * 100}>
              <span className="value-number">0{i + 1}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="about-section process">
        <Reveal className="section-head">
          <h2>From our kitchen to your table</h2>
          <p>Here is how every dish reaches you.</p>
        </Reveal>
        <ol className="process-list">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={(i % 4) * 100}>
              <span className="step-dot">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="about-section">
        <Reveal className="section-head">
          <h2>A taste of what we serve</h2>
        </Reveal>
        <div className="gallery-grid">
          {gallery.map((src, i) => (
            <Reveal key={src} delay={(i % 4) * 100}>
              <img src={src} alt={`Dish from our kitchen ${i + 1}`} loading="lazy" />
            </Reveal>
          ))}
        </div>
      </section>

      <Reveal as="section" className="about-cta">
        <h2>Hungry already?</h2>
        <p>Have a look at today’s menu and order in a few taps.</p>
        <Link to="/menu">Explore Menu</Link>
      </Reveal>
    </main>
  );
};

export default About;