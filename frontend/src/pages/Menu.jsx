import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import Reveal from "../components/Reveal";
import "./Menu.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

function Menu() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");

  useEffect(() => {
    const controller = new AbortController();

    const fetchFoods = async () => {
      try {
        const response = await fetch(`${API_URL}/api/foods`, {
          signal: controller.signal,
        });
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Unable to fetch foods");
        }

        setFoods(Array.isArray(data.foods) ? data.foods : []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchFoods();
    return () => controller.abort();
  }, []);

  const foodTypes = useMemo(() => {
    const set = new Set(
      foods
        .map((item) => item?.foodType?.trim())
        .filter(Boolean)
    );
    return ["All", ...Array.from(set)];
  }, [foods]);

  const filteredFoods = useMemo(() => {
    const q = search.trim().toLowerCase();

    return foods.filter((food) => {
      const matchesType =
        selectedType === "All" ||
        food.foodType?.toLowerCase() === selectedType.toLowerCase();

      const matchesQuery =
        !q ||
        food.name?.toLowerCase().includes(q) ||
        food.description?.toLowerCase().includes(q) ||
        food.foodType?.toLowerCase().includes(q);

      return matchesType && matchesQuery;
    });
  }, [foods, search, selectedType]);

  if (loading) return <Loader text="Loading menu..." />;
  if (error) {
    return (
      <p className="menu-status" role="alert">
        Couldn’t load the menu: {error}
      </p>
    );
  }

  return (
    <main className="menu">
      <Reveal as="header" className="menu-header">
        <div className="menu-header-stage">
          {/* Left: Rising Ember & Flame Pulse */}
          <div className="fk-anim fk-anim--left" aria-hidden="true">
            <svg viewBox="0 0 80 80" fill="none">
              <circle className="fk-ring" cx="40" cy="44" r="24" />
              <path
                className="fk-flame"
                d="M40 16C40 16 54 31 54 45C54 53.28 47.73 60 40 60C32.27 60 26 53.28 26 45C26 38.5 30 33.5 33.5 30C33.5 35 36.5 37.5 38.5 37.5C37 30 40 16 40 16Z"
              />
              <circle className="fk-spark fk-spark--1" cx="24" cy="22" r="2.5" />
              <circle className="fk-spark fk-spark--2" cx="56" cy="26" r="2" />
            </svg>
          </div>

          {/* Center: Title */}
          <div className="menu-header-copy">
            <span className="menu-eyebrow">Romano &bull; Atelier &amp; Table</span>
            <h1>Our Menu</h1>
            <p>Freshly prepared dishes, made with care.</p>
            <span className="menu-divider" aria-hidden="true" />
          </div>

          {/* Right: Culinary Steam & Saffron Orbit */}
          <div className="fk-anim fk-anim--right" aria-hidden="true">
            <svg viewBox="0 0 80 80" fill="none">
              <circle className="fk-orbit" cx="40" cy="40" r="28" />
              <path className="fk-steam fk-steam--1" d="M28 56C24 47 34 40 30 28" />
              <path className="fk-steam fk-steam--2" d="M40 60C36 49 46 41 42 24" />
              <path className="fk-steam fk-steam--3" d="M52 56C48 47 58 40 54 30" />
              <circle className="fk-star" cx="60" cy="20" r="3" />
            </svg>
          </div>
        </div>

        {foods.length > 0 && (
          <div className="menu-toolbar">
            <input
              type="search"
              className="menu-search"
              placeholder="Search dishes..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              aria-label="Search menu items"
            />

            <div className="menu-filters" role="tablist" aria-label="Filter by food type">
              {foodTypes.map((type) => (
                <button
                  key={type}
                  type="button"
                  role="tab"
                  aria-selected={selectedType === type}
                  className={`menu-filter-btn ${selectedType === type ? "is-active" : ""}`}
                  onClick={() => setSelectedType(type)}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>
        )}
      </Reveal>

      {filteredFoods.length === 0 ? (
        <p className="menu-status">
          {foods.length === 0
            ? "No food items available."
            : "No matching dishes found."}
        </p>
      ) : (
        <div className="menu-grid">
          {filteredFoods.map((food, i) => (
            <Reveal key={food._id} delay={(i % 4) * 80}>
              <Link to={`/food/${food._id}`} className="food-card">
                <div className="food-photo">
                  <img
                    src={food.image}
                    alt={food.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <span
                    className={`food-type ${
                      /non/i.test(food.foodType) ? "nonveg" : ""
                    }`}
                  >
                    {food.foodType}
                  </span>
                </div>
                <div className="food-info">
                  <h2>{food.name}</h2>
                  <p>{food.description}</p>
                  <div className="food-footer">
                    <strong>₹{food.price}</strong>
                    <span className="food-cta">View Dish →</span>
                  </div>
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