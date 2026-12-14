
import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./FoodDetails.css";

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
    const fetchFood = async () => {
      try {
        setLoading(true);
        setError("");
        setFood(null);
        setQuantity(1);
        setAdded(false);

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/foods/${id}`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Food not found.");
        }

        setFood(data.food);
      } catch (err) {
        setError(err.message || "Unable to load food details.");
      } finally {
        setLoading(false);
      }
    };

    fetchFood();
  }, [id]);

  const handleAddToCart = () => {
    if (!food || !food.isAvailable) return;

    addToCart(food, quantity);
    setAdded(true);
  };

  if (loading) {
    return <p className="food-details-status">Loading food details...</p>;
  }

  if (error || !food) {
    return (
      <main className="food-details-status">
        <h2>{error || "Food not found."}</h2>
        <Link to="/menu">Back to Menu</Link>
      </main>
    );
  }

  return (
    <main className="food-details-page">
      <div className="food-details-container">
        <div className="food-details-image">
          <img src={food.image} alt={food.name} />
        </div>

        <div className="food-details-info">
          <span
            className={`food-type ${/non/i.test(food.foodType) ? "nonveg" : ""
              }`}
          >
            {food.foodType}
          </span>

          <p className="food-details-label">FIRE KITCHEN SPECIAL</p>

          <h1>{food.name}</h1>

          <p className="food-details-description">
            {food.description}
          </p>

          <h2 className="food-details-price">₹{food.price}</h2>

          <p className="food-details-availability">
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

                  <strong>{quantity}</strong>

                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                type="button"
                className="food-add-cart-btn"
                onClick={handleAddToCart}
              >
                {added ? "Add More to Cart" : "Add to Cart"} — ₹
                {food.price * quantity}
              </button>


              <button
                type="button"
                className="food-order-now-btn"
                onClick={() => {
                  addToCart(food, quantity);
                  navigate("/checkout");
                }}
              >
                Order Now — ₹{food.price * quantity}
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
            </>
          )}

          <Link to="/menu" className="food-back-link">
            ← Back to Menu
          </Link>
        </div>
      </div>
    </main>
  );
};

export default FoodDetails;
