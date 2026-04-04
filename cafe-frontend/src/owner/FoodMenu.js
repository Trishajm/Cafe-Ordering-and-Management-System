import React, { useState, useEffect } from "react";
import "./FoodMenu.css";
import { useParams } from "react-router-dom";

const FoodMenu = () => {

  const { cafeId } = useParams();

  const [foods, setFoods] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [images, setImages] = useState([]);

  const [newFood, setNewFood] = useState({
    name: "",
    category: "Main Course",
    foodType: "VEG",
    price: "",
    prepTime: "",
    description: "",
    available: true,
    images: [],
    imageIndex: 0
  });

  /* ================= LOAD MENU FROM BACKEND ================= */
  useEffect(() => {

    if (!cafeId) return;

    fetch(`http://localhost:8080/api/owner/cafes/${cafeId}/menu`)
      .then(res => {
        if (!res.ok) throw new Error("Server error");
        return res.json();
      })
      .then(data => {

        const safeFoods = (Array.isArray(data) ? data : []).map(f => ({
          ...f,
          foodType: f.type || f.foodType || "VEG",
          prepTime: f.preparationTime || f.prepTime || "",
          images: Array.isArray(f.images) ? f.images : [],
          imageIndex: 0
        }));

        setFoods(safeFoods);

      })
      .catch(err => console.error("Fetch error:", err));

  }, [cafeId]);

  const handleChange = (field, value) => {
    setNewFood(prev => ({
      ...prev,
      [field]: value
    }));
  };

  /* ================= MULTIPLE IMAGE UPLOAD ================= */
  const handleImageUpload = (e) => {

    const files = Array.from(e.target.files);
    setImages(files);

    const preview = files.map(file => URL.createObjectURL(file));

    setNewFood(prev => ({
      ...prev,
      images: preview
    }));
  };

  /* ================= SAVE FOOD ================= */
  const saveFood = async () => {

    if (!newFood.name || !newFood.price || !newFood.prepTime) {
      alert("Food name, price and preparation time are required");
      return;
    }

    const formData = new FormData();

    formData.append("name", newFood.name);
    formData.append("category", newFood.category);
    formData.append("type", newFood.foodType);
    formData.append("price", newFood.price);
    formData.append("preparationTime", newFood.prepTime);
    formData.append("description", newFood.description);
    formData.append("available", newFood.available);

    images.forEach(img => formData.append("images", img));

    try {

      await fetch(`http://localhost:8080/api/owner/cafes/${cafeId}/menu`, {
        method: "POST",
        body: formData
      });

      alert("Food item added successfully!");

      setShowModal(false);
      setImages([]);

      setNewFood({
        name: "",
        category: "Main Course",
        foodType: "VEG",
        price: "",
        prepTime: "",
        description: "",
        available: true,
        images: [],
        imageIndex: 0
      });

      // reload menu
      const res = await fetch(`http://localhost:8080/api/owner/cafes/${cafeId}/menu`);
      const data = await res.json();
      setFoods(Array.isArray(data) ? data : []);

    } catch (err) {
      console.error(err);
    }
  };

  /* ================= CONFIRM DELETE ================= */
  const confirmDelete = () => {
    setFoods(foods.filter(f => f.id !== deleteId));
    setDeleteId(null);
  };

  /* ================= EDIT ================= */
  const editFood = (food) => {
    setNewFood(food);
    setEditingId(food.id);
    setShowModal(true);
  };

  /* ================= IMAGE NAVIGATION ================= */
  const changeImage = (id, direction) => {

    setFoods(foods.map(food => {

      if (food.id !== id) return food;

      const imgs = Array.isArray(food.images) ? food.images : [];
      if (imgs.length === 0) return food;

      const current = food.imageIndex || 0;
      const next =
        direction === "next"
          ? (current + 1) % imgs.length
          : (current - 1 + imgs.length) % imgs.length;

      return { ...food, imageIndex: next };

    }));
  };

  return (
    <div className="food-page">

      <div className="food-header">
        <h2>Food Menu Management</h2>
        <button className="primary-btn" onClick={() => setShowModal(true)}>
          + Add Food Item
        </button>
      </div>

      <div className="food-grid">

        {(foods || []).map(food => {

          const imgs = Array.isArray(food.images) ? food.images : [];

          return (
            <div key={food.id} className="food-card">

              {imgs.length > 0 && (
                <div className="image-slider">

                  <img
                    src={imgs[food.imageIndex || 0]}
                    alt={food.name || ""}
                    className="food-img"
                  />

                  {imgs.length > 1 && (
                    <>
                      <button className="img-arrow left"
                        onClick={() => changeImage(food.id, "prev")}
                      >‹</button>

                      <button className="img-arrow right"
                        onClick={() => changeImage(food.id, "next")}
                      >›</button>
                    </>
                  )}

                </div>
              )}

              <div className="food-content">

                <div className="food-top">
                  <h3>{food.name || ""}</h3>

                  <span className={`type ${(food.foodType || "").toLowerCase()}`}>
                    {food.foodType || ""}
                  </span>
                </div>

                <p className="category">{food.category || ""}</p>
                <p className="price">₹ {food.price || ""}</p>
                <p className="prep">Prep: {food.prepTime || ""} mins</p>
                <p className="desc">{food.description || ""}</p>

                <span className={`status ${food.available ? "available" : "unavailable"}`}>
                  {food.available ? "Available" : "Unavailable"}
                </span>

                <div className="actions">
                  <button onClick={() => editFood(food)}>Edit</button>
                  <button className="delete-icon" onClick={() => setDeleteId(food.id)}>🗑</button>
                </div>

              </div>

            </div>
          );

        })}

      </div>

      {/* ================= FOOD MODAL ================= */}
      {showModal && (
        <div className="modal">
          <div className="modal-card">

            <h3>{editingId ? "Edit Food" : "Add New Food"}</h3>

            <input
              placeholder="Food Name"
              value={newFood.name}
              onChange={e => handleChange("name", e.target.value)}
            />

            <select
              value={newFood.category}
              onChange={e => handleChange("category", e.target.value)}
            >
              <option>Main Course</option>
              <option>Starters</option>
              <option>Beverages</option>
              <option>Desserts</option>
              <option>Combos</option>
            </select>

            <select
              value={newFood.foodType}
              onChange={e => handleChange("foodType", e.target.value)}
            >
              <option value="VEG">VEG</option>
              <option value="EGG">EGG</option>
              <option value="NON-VEG">NON-VEG</option>
            </select>

            <input
              type="number"
              placeholder="Price"
              value={newFood.price}
              onChange={e => handleChange("price", e.target.value)}
            />

            <input
              type="number"
              placeholder="Preparation Time (mins)"
              value={newFood.prepTime}
              onChange={e => handleChange("prepTime", e.target.value)}
            />

            <textarea
              placeholder="Description"
              value={newFood.description}
              onChange={e => handleChange("description", e.target.value)}
            />

            <label className="upload-btn">
              Upload Images
              <input type="file" multiple hidden onChange={handleImageUpload} />
            </label>

            {newFood.images.length > 0 && (
              <div className="preview-images">
                {newFood.images.map((img, index) => (
                  <img key={index} src={img} alt="preview"/>
                ))}
              </div>
            )}

            <label className="toggle">
              <input
                type="checkbox"
                checked={newFood.available}
                onChange={e => handleChange("available", e.target.checked)}
              />
              Available
            </label>

            <div className="modal-actions">
              <button onClick={() => setShowModal(false)}>Cancel</button>
              <button className="primary-btn" onClick={saveFood}>Save</button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default FoodMenu;