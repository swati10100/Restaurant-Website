
import { Link } from "react-router-dom";
import "./Home.css";

import heroFood from "../assets/hero-food.png";
import catBowls from "../assets/cat-bowls.png";
import catDrinks from "../assets/cat-drinks.png";
import catMains from "../assets/cat-mains.png";
import catSalads from "../assets/cat-salads.png";
import dishBowl from "../assets/dish-bowl.png";

import Slider from "../components/Slider";
import Reveal from "../components/Reveal";

const categories = [
  { name: "Bowls", image: catBowls },
  { name: "Mains", image: catMains },
  { name: "Salads", image: catSalads },
  { name: "Drinks", image: catDrinks },
];

const Home = () => {
  return (
    <main className="home">

      {/* Hero Section */}
      <section className="hero">
        <Slider />

        <div className="hero-content">
          <h1>Eat Fresh. Live Better.</h1>
          <p>
            Delicious meals made from fresh ingredients, prepared with care.
          </p>

          <div className="hero-buttons">
            <Link to="/menu" className="primary-btn">
              Explore Menu
            </Link>
            <Link to="/menu" className="secondary-btn">
              Order Now
            </Link>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story">
        <Reveal>
          <img src={heroFood} alt="Fresh healthy food bowl" />
        </Reveal>

        <Reveal delay={150}>
          <h2>Made fresh, served with love</h2>
          <p>
            Discover the goodness of fresh ingredients and delicious meals,
            thoughtfully prepared to make every bite special.
          </p>
          <Link to="/about">Know more about us</Link>
        </Reveal>
      </section>

      {/* Highlights Section */}
      <section className="highlights">
        <div className="highlight-item">
          <span className="highlight-icon">✦</span>
          <div>
            <h3>Fresh Flavours</h3>
            <p>Made to delight your taste buds</p>
          </div>
        </div>

        <div className="highlight-item">
          <span className="highlight-icon">♨</span>
          <div>
            <h3>Made with Care</h3>
            <p>Every meal deserves attention</p>
          </div>
        </div>

        <div className="highlight-item">
          <span className="highlight-icon">♡</span>
          <div>
            <h3>Food You Love</h3>
            <p>Something delicious for every mood</p>
          </div>
        </div>
      </section>

      {/* Explore Categories */}
      <section className="categories-section">
        <Reveal>
          <div className="section-heading">
            <span>EXPLORE OUR MENU</span>
            <h2>Find Your Favourite</h2>
            <p>Explore delicious choices for every craving.</p>
          </div>
        </Reveal>

        <div className="category-grid">
          {categories.map((category, index) => (
            <Reveal key={category.name} delay={index * 100}>
              <Link to="/menu" className="category-card">
                <img src={category.image} alt={category.name} />
                <div className="category-overlay">
                  <h3>{category.name}</h3>
                  <span>Explore Menu <span>→</span></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Chef's Special */}
      <section className="special-section">
        <Reveal>
          <div className="special-content">
            <span className="section-eyebrow">A TASTE TO REMEMBER</span>
            <h2>A Bowl Full of Flavour</h2>
            <p>
              Discover a delicious combination of aromatic rice,
              rich spices and flavourful ingredients.
            </p>
            <Link to="/menu" className="special-btn">
              Explore Our Menu <span>→</span>
            </Link>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="special-image">
            <img src={dishBowl} alt="Fire Kitchen special biryani bowl" />
            <div className="special-image-label">
              <span>FIRE KITCHEN</span>
              <strong>Made for food lovers</strong>
            </div>
          </div>
        </Reveal>
      </section>

      {/* How It Works */}
      <section className="how-section">
        <Reveal>
          <div className="section-heading">
            <span>YOUR FOOD JOURNEY</span>
            <h2>How It Works</h2>
            <p>Your favourite food is just a few simple steps away.</p>
          </div>
        </Reveal>

        <div className="steps-grid">
          <Reveal delay={0}>
            <div className="step-card">
              <div className="step-number">01</div>
              <div className="step-icon">⌕</div>
              <h3>Explore Menu</h3>
              <p>Browse our menu and find something you love.</p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="step-card">
              <div className="step-number">02</div>
              <div className="step-icon">🛒</div>
              <h3>Add to Cart</h3>
              <p>Choose your favourites and add them to your cart.</p>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <div className="step-card">
              <div className="step-number">03</div>
              <div className="step-icon">↗</div>
              <h3>Place Your Order</h3>
              <p>Complete your order and enjoy your food.</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Final CTA */}
      <section className="home-cta">
        <div className="cta-content">
          <Reveal>
            <span>GOOD FOOD. GOOD MOOD.</span>
            <h2>Craving Something Delicious?</h2>
            <p>
              Your next favourite meal is waiting. Explore the Fire Kitchen menu.
            </p>
            <Link to="/menu" className="cta-btn">
              Order Now <span>→</span>
            </Link>
          </Reveal>
        </div>
      </section>

    </main>
  );
};

export default Home;
