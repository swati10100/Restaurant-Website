
import { useState } from "react";
import { useNavigate } from "react-router-dom";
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
    isAvailable: true
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await apiRequest("/api/foods", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          price: Number(formData.price)
        })
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to add food");
      }

      alert("Food added successfully!");
      navigate("/admin/foods");

    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="admin-add-food">
      <div className="add-food-heading">
        <h1>Add New Food</h1>
        <p>Add a new item to your restaurant menu.</p>
      </div>

      <form className="add-food-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Food Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter food name"
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter food description"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Price (₹)</label>
            <input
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
            <label>Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              placeholder="e.g. Pizza"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Food Image URL</label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Paste image URL"
            required
          />
        </div>

        <div className="form-group">
          <label>Food Type</label>
          <select
            name="foodType"
            value={formData.foodType}
            onChange={handleChange}
          >
            <option value="Veg">Veg</option>
            <option value="Non-Veg">Non-Veg</option>
          </select>
        </div>

        <label className="availability-check">
          <input
            type="checkbox"
            name="isAvailable"
            checked={formData.isAvailable}
            onChange={handleChange}
          />
          Food is available
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Adding Food..." : "Add Food"}
        </button>
      </form>
    </div>
  );
}

export default AdminAddFood;
