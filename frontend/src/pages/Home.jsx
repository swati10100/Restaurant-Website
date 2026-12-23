
import { Link } from "react-router-dom";
import "./Home.css";
const NEW_YEAR_BANNER =
  "https://res.cloudinary.com/oeglzzls/image/upload/f_auto,q_auto/Gemini_Generated_Image_b2af635377a7f50a";
const IS_NEW_YEAR_2027 = true; // Baad mein false kar dena normal Slider ke liye

import VideoSection from "../components/VideoSection";
import kitchenVideo from "../assets/kitchen.mp4";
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
      {/* Hero Section */}
      {IS_NEW_YEAR_2027 ? (
        <section className="hero hero--ny2027" aria-label="FIRE & KITCHEN New Year 2027">
          <div className="hero-ny-media">
            <img
              src={NEW_YEAR_BANNER}
              alt="FIRE & KITCHEN — Welcome 2027. A Fresh Year. A Fresh Beginning."
              className="hero-ny-banner"
              fetchPriority="high"
            />
            <div className="hero-particles" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
          {/* Left & Right Looping Flowers + Crackers Blossom */}
          <div className="hero-celebration" aria-hidden="true">
            {/* Left Side */}
            <div className="celeb-side celeb-left">
              <span className="cracker-burst cb-1" />
              <span className="cracker-burst cb-2" />
              <span className="flower-petal fp-1">✿</span>
              <span className="flower-petal fp-2">❀</span>
              <span className="flower-petal fp-3">✦</span>
              <span className="flower-petal fp-4">✿</span>
              <span className="flower-petal fp-5">❋</span>
            </div>

            {/* Right Side */}
            <div className="celeb-side celeb-right">
              <span className="cracker-burst cb-1" />
              <span className="cracker-burst cb-2" />
              <span className="flower-petal fp-1">❀</span>
              <span className="flower-petal fp-2">✿</span>
              <span className="flower-petal fp-3">✦</span>
              <span className="flower-petal fp-4">❋</span>
              <span className="flower-petal fp-5">✿</span>
            </div>
          </div>
          {/* Banner mein button already baked hai, ye invisible link poore banner/CTA ko clickable banata hai */}
          <Link to="/menu" className="hero-ny-link" aria-label="Explore Our Menu" />
        </section>
      ) : (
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
      )}

      <VideoSection
        eyebrow="Our kitchen"
        title="See how we cook"
        text="A quick look at the care that goes into every dish."
        src={kitchenVideo}
      />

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
      {/* New Year Showcase Slider (Hero banner ke saath slider bhi active) */}
      {IS_NEW_YEAR_2027 && (
        <section className="ny-showcase" aria-label="Featured Dishes">
          <div className="ny-showcase-head">
            <span>NEW YEAR 2027 TABLE</span>
            <h2>Fresh From Our Kitchen</h2>
          </div>
          <div className="ny-showcase-frame">
            <Slider />
          </div>
        </section>
      )}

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
