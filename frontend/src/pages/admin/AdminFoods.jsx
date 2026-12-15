
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AdminFoods.css";
import { apiRequest } from "../../services/api";

function AdminFoods() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [savingId, setSavingId] = useState(null);

  const fetchFoods = async () => {
    try {
      const response = await apiRequest("/api/foods");
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch foods");
      }

      setFoods(data.foods);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFoods();
  }, []);

  const deleteFood = async (id) => {
    if (!window.confirm("Are you sure you want to delete this food?")) {
      return;
    }

    try {
      setDeletingId(id);

      const response = await apiRequest(`/api/foods/${id}`, {
        method: "DELETE"
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to delete food");
      }

      setFoods((prev) => prev.filter((food) => food._id !== id));
    } catch (err) {
      alert(err.message);
    } finally {
      setDeletingId(null);
    }
  };

  const startEditing = (food) => {
    setEditingId(food._id);

    setEditForm({
      name: food.name,
      description: food.description || "",
      price: food.price,
      category: food.category,
      image: food.image,
      foodType: food.foodType,
      isAvailable: food.isAvailable
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({});
  };

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;

    setEditForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const saveFood = async (id) => {
    try {
      setSavingId(id);

      const response = await apiRequest(`/api/foods/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...editForm,
          price: Number(editForm.price)
        })
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update food");
      }

      setFoods((prev) =>
        prev.map((food) => food._id === id ? data.food : food)
      );

      setEditingId(null);
      setEditForm({});

      alert("Food updated successfully!");
    } catch (err) {
      alert(err.message);
    } finally {
      setSavingId(null);
    }
  };

  if (loading) {
    return <p className="admin-food-message">Loading foods...</p>;
  }

  if (error) {
    return <p className="admin-food-message">{error}</p>;
  }

  return (
    <div className="admin-foods">
      <div className="admin-foods-header">
        <div>
          <h1>Manage Foods</h1>
          <p>Manage all your restaurant food items.</p>
        </div>

        <Link to="/admin/add-food" className="add-food-btn">
          + Add New Food
        </Link>
      </div>

      <div className="admin-foods-table-wrapper">
        <table className="admin-foods-table">
          <thead>
            <tr>
              <th>Food</th>
              <th>Category</th>
              <th>Price</th>
              <th>Type</th>
              <th>Availability</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {foods.length === 0 ? (
              <tr>
                <td colSpan="6">No foods found.</td>
              </tr>
            ) : (
              foods.map((food) => (
                <tr key={food._id}>
                  <td className="food-info">
                    {editingId === food._id ? (
                      <div className="food-edit-inputs">
                        <input
                          type="text"
                          name="name"
                          value={editForm.name}
                          onChange={handleEditChange}
                          placeholder="Food name"
                          required
                        />

                        <input
                          type="url"
                          name="image"
                          value={editForm.image}
                          onChange={handleEditChange}
                          placeholder="Image URL"
                          required
                        />

                        <textarea
                          name="description"
                          value={editForm.description}
                          onChange={handleEditChange}
                          placeholder="Description"
                        />
                      </div>
                    ) : (
                      <>
                        <img src={food.image} alt={food.name} />
                        <span>{food.name}</span>
                      </>
                    )}
                  </td>

                  <td>
                    {editingId === food._id ? (
                      <input
                        type="text"
                        name="category"
                        value={editForm.category}
                        onChange={handleEditChange}
                        required
                      />
                    ) : (
                      food.category
                    )}
                  </td>

                  <td>
                    {editingId === food._id ? (
                      <input
                        type="number"
                        name="price"
                        min="0"
                        step="0.01"
                        value={editForm.price}
                        onChange={handleEditChange}
                        required
                      />
                    ) : (
                      `₹${food.price}`
                    )}
                  </td>

                  <td>
                    {editingId === food._id ? (
                      <select
                        name="foodType"
                        value={editForm.foodType}
                        onChange={handleEditChange}
                      >
                        <option value="Veg">Veg</option>
                        <option value="Non-Veg">Non-Veg</option>
                      </select>
                    ) : (
                      food.foodType
                    )}
                  </td>

                  <td>
                    {editingId === food._id ? (
                      <label className="availability-check">
                        <input
                          type="checkbox"
                          name="isAvailable"
                          checked={editForm.isAvailable}
                          onChange={handleEditChange}
                        />
                        Available
                      </label>
                    ) : (
                      <span
                        className={
                          food.isAvailable ? "available" : "unavailable"
                        }
                      >
                        {food.isAvailable ? "Available" : "Unavailable"}
                      </span>
                    )}
                  </td>

                  <td className="food-actions">
                    {editingId === food._id ? (
                      <>
                        <button
                          onClick={() => saveFood(food._id)}
                          disabled={savingId === food._id}
                        >
                          {savingId === food._id ? "Saving..." : "Save"}
                        </button>

                        <button
                          onClick={cancelEditing}
                          disabled={savingId === food._id}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEditing(food)}
                          disabled={editingId !== null || deletingId !== null}
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => deleteFood(food._id)}
                          disabled={deletingId === food._id || editingId !== null}
                        >
                          {deletingId === food._id ? "Deleting..." : "Delete"}
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminFoods;
