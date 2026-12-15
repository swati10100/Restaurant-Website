import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import Reveal from "../components/Reveal";
import "./Menu.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Menu() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await fetch(`${API_URL}/api/foods`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to fetch foods");
        }

        setFoods(data.foods);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, []);

  if (loading) return <Loader text="Loading menu..." />;
  if (error) return <p className="menu-status" role="alert">Couldn’t load the menu: {error}</p>;

  return (
    <main className="menu">
      <Reveal as="header" className="menu-header">
        <h1>Our Menu</h1>
        <p>Freshly prepared dishes, made with care.</p>
      </Reveal>

      {foods.length === 0 ? (
        <p className="menu-status">No food items available.</p>
      ) : (
        <div className="menu-grid">
          {foods.map((food, i) => (
            <Reveal key={food._id} delay={(i % 4) * 80}>
            <Link to={`/food/${food._id}`} className="food-card">
              <div className="food-photo">
                <img src={food.image} alt={food.name} loading="lazy" />
              </div>
              <div className="food-info">
                <span className={`food-type ${/non/i.test(food.foodType) ? "nonveg" : ""}`}>
                  {food.foodType}
                </span>
                <h2>{food.name}</h2>
                <p>{food.description}</p>
                <strong>₹{food.price}</strong>
              </div>
            </Link>
            </Reveal>
          ))}
        </div>
      )}
    </main>
  );
}

export default Menu;