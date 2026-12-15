import { Link } from "react-router-dom";
import "./Home.css";
import heroFood from "../assets/hero-food.png";
import Slider from "../components/Slider";
import Reveal from "../components/Reveal";

const Home = () => {
  return (
    <main className="home">
      <section className="hero">
        <Slider />
        <div className="hero-content">
          <h1>Eat Fresh. Live Better.</h1>
          <p>Delicious meals made from fresh ingredients, prepared with care.</p>
          <div className="hero-buttons">
            <Link to="/menu" className="primary-btn">Explore Menu</Link>
            <Link to="/menu" className="secondary-btn">Order Now</Link>
          </div>
        </div>
      </section>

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
    </main>
  );
};

export default Home;