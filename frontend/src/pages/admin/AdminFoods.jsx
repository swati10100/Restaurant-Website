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
      setError("");
      const response = await apiRequest("/api/foods");
      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to fetch foods");
      }

      setFoods(data.foods || []);
    } catch (err) {
      setError(err.message || "Failed to fetch foods");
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
        method: "DELETE",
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
      name: food.name || "",
      description: food.description || "",
      price: food.price ?? "",
      category: food.category || "",
      image: food.image || "",
      foodType: food.foodType || "Veg",
      isAvailable: Boolean(food.isAvailable),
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
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const saveFood = async (id) => {
    try {
      setSavingId(id);

      const response = await apiRequest(`/api/foods/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...editForm,
          price: Number(editForm.price),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Unable to update food");
      }

      setFoods((prev) =>
        prev.map((food) => (food._id === id ? data.food : food))
      );

      setEditingId(null);
      setEditForm({});
    } catch (err) {
      alert(err.message);
    } finally {
      setSavingId(null);
    }
  };

  if (loading) {
    return <p className="admin-food-message">Loading Romano menu items...</p>;
  }

  if (error) {
    return (
      <div className="admin-food-message admin-food-error" role="alert">
        <p>{error}</p>
        <button type="button" className="food-retry-btn" onClick={fetchFoods}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <section className="admin-foods" aria-label="Manage Foods">
      <header className="admin-foods-header">
        <div>
          <span className="admin-foods-eyebrow">
            ROMANO &bull; CULINARY CATALOG
          </span>
          <h1>Manage Foods</h1>
          <p>Curate, price, and update Romano&apos;s kitchen menu.</p>
        </div>

        <Link to="/admin/add-food" className="add-food-btn">
          + Add New Food
        </Link>
      </header>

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
                <td colSpan="6" className="empty-foods-cell">
                  No foods found. Add your first dish to get started.
                </td>
              </tr>
            ) : (
              foods.map((food) => {
                const isEditing = editingId === food._id;

                return (
                  <tr
                    key={food._id}
                    className={isEditing ? "is-editing" : undefined}
                  >
                    <td className="food-info">
                      {isEditing ? (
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
                            rows="2"
                          />
                        </div>
                      ) : (
                        <div className="food-preview">
                          <img
                            src={food.image}
                            alt={food.name}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <span className="food-name">{food.name}</span>
                            {food.description && (
                              <small className="food-desc">
                                {food.description}
                              </small>
                            )}
                          </div>
                        </div>
                      )}
                    </td>

                    <td>
                      {isEditing ? (
                        <input
                          type="text"
                          className="food-inline-input"
                          name="category"
                          value={editForm.category}
                          onChange={handleEditChange}
                          required
                        />
                      ) : (
                        <span className="food-category-pill">
                          {food.category}
                        </span>
                      )}
                    </td>

                    <td>
                      {isEditing ? (
                        <input
                          type="number"
                          className="food-inline-input food-price-input"
                          name="price"
                          min="0"
                          step="0.01"
                          value={editForm.price}
                          onChange={handleEditChange}
                          required
                        />
                      ) : (
                        <strong className="food-price">
                          ₹{Number(food.price || 0).toLocaleString("en-IN")}
                        </strong>
                      )}
                    </td>

                    <td>
                      {isEditing ? (
                        <select
                          className="food-inline-select"
                          name="foodType"
                          value={editForm.foodType}
                          onChange={handleEditChange}
                        >
                          <option value="Veg">Veg</option>
                          <option value="Non-Veg">Non-Veg</option>
                        </select>
                      ) : (
                        <span
                          className={`food-type-badge ${
                            food.foodType === "Non-Veg" ? "non-veg" : "veg"
                          }`}
                        >
                          {food.foodType}
                        </span>
                      )}
                    </td>

                    <td>
                      {isEditing ? (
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
                          className={`food-status ${
                            food.isAvailable ? "available" : "unavailable"
                          }`}
                        >
                          {food.isAvailable ? "Available" : "Unavailable"}
                        </span>
                      )}
                    </td>

                    <td className="food-actions">
                      {isEditing ? (
                        <>
                          <button
                            type="button"
                            className="btn-save"
                            onClick={() => saveFood(food._id)}
                            disabled={savingId === food._id}
                          >
                            {savingId === food._id ? "Saving..." : "Save"}
                          </button>

                          <button
                            type="button"
                            className="btn-cancel"
                            onClick={cancelEditing}
                            disabled={savingId === food._id}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            className="btn-edit"
                            onClick={() => startEditing(food)}
                            disabled={editingId !== null || deletingId !== null}
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="btn-delete"
                            onClick={() => deleteFood(food._id)}
                            disabled={
                              deletingId === food._id || editingId !== null
                            }
                          >
                            {deletingId === food._id ? "Deleting..." : "Delete"}
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AdminFoods;