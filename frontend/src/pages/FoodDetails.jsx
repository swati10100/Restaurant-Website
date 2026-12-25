import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import Loader from "../components/Loader";
import Reveal from "../components/Reveal";
import "./FoodDetails.css";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

const FoodDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [food, setFood] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchFood = async () => {
      try {
        setLoading(true);
        setError("");
        setFood(null);
        setQuantity(1);
        setAdded(false);

        const response = await fetch(`${API_URL}/api/foods/${id}`, {
          signal: controller.signal,
        });
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Food not found.");
        }

        setFood(data.food);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unable to load food details.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchFood();
    return () => controller.abort();
  }, [id]);

  const handleAddToCart = () => {
    if (!food || !food.isAvailable) return;

    addToCart(food, quantity);
    setAdded(true);
  };

  if (loading) return <Loader text="Loading food details..." />;

  if (error || !food) {
    return (
      <main className="food-details-status">
        <h2>{error || "Food not found."}</h2>
        <Link to="/menu">Back to Menu</Link>
      </main>
    );
  }

  const total = food.price * quantity;

  return (
    <main className="food-details-page">
      <div className="food-details-container">
        <Reveal className="food-details-image">
          <img
            src={food.image}
            alt={food.name}
            referrerPolicy="no-referrer"
          />
        </Reveal>

        <Reveal className="food-details-info" delay={150}>
          <span
            className={`food-details-type ${
              /non/i.test(food.foodType) ? "nonveg" : ""
            }`}
          >
            {food.foodType}
          </span>

          <p className="food-details-label">Romano Atelier Signature</p>

          <h1>{food.name}</h1>

          <p className="food-details-description">{food.description}</p>

          <p className="food-details-price">₹{food.price}</p>

          <p
            className={`food-details-availability ${
              food.isAvailable ? "" : "off"
            }`}
          >
            {food.isAvailable ? "Available to order" : "Currently unavailable"}
          </p>

          {food.isAvailable && (
            <>
              <div className="food-quantity">
                <span>Quantity</span>

                <div className="quantity-controls">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>

                  <strong aria-live="polite">{quantity}</strong>

                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="food-actions">
                <button
                  type="button"
                  className="food-add-cart-btn"
                  onClick={handleAddToCart}
                >
                  {added ? "Add More to Cart" : "Add to Cart"} — ₹{total}
                </button>

                <button
                  type="button"
                  className="food-order-now-btn"
                  onClick={() => {
                    addToCart(food, quantity);
                    navigate("/checkout");
                  }}
                >
                  Order Now — ₹{total}
                </button>

                {added && (
                  <button
                    type="button"
                    className="food-view-cart-btn"
                    onClick={() => navigate("/cart")}
                  >
                    View Cart
                  </button>
                )}
              </div>
            </>
          )}

          <Link to="/menu" className="food-back-link">
            ← Back to Menu
          </Link>
        </Reveal>
      </div>
    </main>
  );
};

export default FoodDetails;