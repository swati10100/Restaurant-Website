
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Menu.css";

function Menu() {
  const navigate = useNavigate();

  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/foods`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to fetch foods");
        }

        setFoods(data.foods || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchFoods();
  }, []);

  if (loading) return <p className="menu-status">Loading menu...</p>;

  if (error) {
    return (
      <p className="menu-status" role="alert">
        Couldn’t load the menu: {error}
      </p>
    );
  }

  return (
    <main className="menu">
      <header className="menu-header">
        <h1>Our Menu</h1>
        <p>Freshly prepared dishes, made with care.</p>
      </header>

      {foods.length === 0 ? (
        <p className="menu-status">No food items available.</p>
      ) : (
        <div className="menu-grid">
          {foods.map((food) => (
            <article
              className="food-card"
              key={food._id}
              onClick={() => navigate(`/food/${food._id}`)}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  navigate(`/food/${food._id}`);
                }
              }}
            >
              <div className="food-photo">
                <img
                  src={food.image}
                  alt={food.name}
                  loading="lazy"
                />
              </div>

              <div className="food-info">
                <span
                  className={`food-type ${
                    /non/i.test(food.foodType) ? "nonveg" : ""
                  }`}
                >
                  {food.foodType}
                </span>

                <h2>{food.name}</h2>
                <p>{food.description}</p>
                <strong>₹{food.price}</strong>

                <span className="food-view-link">
                  View Details →
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}

export default Menu;
