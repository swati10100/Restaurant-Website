
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AdminFoods.css";

function AdminFoods() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  const fetchFoods = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/foods`);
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

      const response = await fetch(
       `${import.meta.env.VITE_API_URL}/api/foods/${id}`,
        { method: "DELETE" }
      );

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

  if (loading) return <p className="admin-food-message">Loading foods...</p>;
  if (error) return <p className="admin-food-message">{error}</p>;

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
                    <img src={food.image} alt={food.name} />
                    <span>{food.name}</span>
                  </td>

                  <td>{food.category}</td>
                  <td>₹{food.price}</td>
                  <td>{food.foodType}</td>

                  <td>
                    <span className={food.isAvailable ? "available" : "unavailable"}>
                      {food.isAvailable ? "Available" : "Unavailable"}
                    </span>
                  </td>

                  <td className="food-actions">
                    <Link to={`/admin/edit-food/${food._id}`}>
                      Edit
                    </Link>

                    <button
                      onClick={() => deleteFood(food._id)}
                      disabled={deletingId === food._id}
                    >
                      {deletingId === food._id ? "Deleting..." : "Delete"}
                    </button>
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
