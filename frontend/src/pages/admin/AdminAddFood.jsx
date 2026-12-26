import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./AdminAddFood.css";
import { apiRequest } from "../../services/api";

function AdminAddFood() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    foodType: "Veg",
    isAvailable: true,
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await apiRequest("/api/foods", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price),
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to add food");
      }

      navigate("/admin/foods");
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="admin-add-food" aria-label="Add New Food">
      <header className="add-food-heading">
        <div>
          <span className="add-food-eyebrow">ROMANO &bull; CULINARY CATALOG</span>
          <h1>Add New Food</h1>
          <p>Add a new signature item to Romano&apos;s menu.</p>
        </div>

        <Link to="/admin/foods" className="add-food-back-link">
          ← Back to Foods
        </Link>
      </header>

      <form className="add-food-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="food-name">Food Name</label>
          <input
            id="food-name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Truffle Burrata Pizza"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="food-description">Description</label>
          <textarea
            id="food-description"
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe ingredients, plating, and flavor notes"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="food-price">Price (₹)</label>
            <input
              id="food-price"
              type="number"
              name="price"
              min="0"
              step="0.01"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="food-category">Category</label>
            <input
              id="food-category"
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Pizza"
              required
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="food-image">Food Image URL</label>
            <input
              id="food-image"
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="Paste image URL"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="food-type">Food Type</label>
            <select
              id="food-type"
              name="foodType"
              value={formData.foodType}
              onChange={handleChange}
            >
              <option value="Veg">Veg</option>
              <option value="Non-Veg">Non-Veg</option>
            </select>
          </div>
        </div>

        {formData.image.trim() && (
          <div className="add-food-preview">
            <span>Preview</span>
            <img
              src={formData.image.trim()}
              alt={formData.name || "Food preview"}
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        <label className="availability-check" htmlFor="food-available">
          <input
            id="food-available"
            type="checkbox"
            name="isAvailable"
            checked={formData.isAvailable}
            onChange={handleChange}
          />
          Food is available
        </label>

        <div className="add-food-actions">
          <button type="submit" className="add-food-submit" disabled={loading}>
            {loading ? "Adding Food..." : "Add Food"}
          </button>
        </div>
      </form>
    </section>
  );
}

export default AdminAddFood;