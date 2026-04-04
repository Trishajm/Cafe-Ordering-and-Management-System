import React, { useEffect, useState } from "react";
import styles from "./OwnerMyCafes.module.css";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEdit, FaTrash, FaImage } from "react-icons/fa";

const OwnerMyCafes = () => {

  const navigate = useNavigate();
  const [cafes, setCafes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCafes();
  }, []);

  const fetchCafes = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8080/api/owner/cafes",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      setCafes(data);
      setLoading(false);

    } catch (error) {

      console.error("Error fetching cafes:", error);
      setLoading(false);

    }

  };



  const handleImageUpload = async (event, cafeId) => {

    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    const token = localStorage.getItem("token");

    try {

      await fetch(
        `http://localhost:8080/api/owner/cafes/${cafeId}/upload-image`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      );

      fetchCafes();

    } catch (error) {

      console.error("Upload failed:", error);

    }

  };



  const handleDelete = async (cafeId) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this cafe?"
    );

    if (!confirmDelete) return;

    try {

      const token = localStorage.getItem("token");

      await fetch(
        `http://localhost:8080/api/owner/cafes/${cafeId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      fetchCafes();

    } catch (error) {

      console.error("Delete failed:", error);

    }

  };



  if (loading) {
    return <div className={styles.loading}>Loading cafes...</div>;
  }



  return (

    <div className={styles.mycafesPage}>

      <h2 className={styles.pageTitle}>My Cafes</h2>

      {cafes.length === 0 ? (

        <div className={styles.emptyState}>
          <h3>No cafes yet</h3>
          <p>Start by registering your first cafe.</p>
        </div>

      ) : (

        <div className={styles.cafesGrid}>

          {cafes.map((cafe) => (

            <div key={cafe.id} className={styles.cafeCard}>

              <div className={styles.imageWrapper}>

                <img
                  src={
                    cafe.imageName
                      ? `http://localhost:8080/uploads/${cafe.imageName}`
                      : "https://images.unsplash.com/photo-1509042239860-f550ce710b93"
                  }
                  alt="Cafe"
                />

                <label className={styles.uploadIcon}>
                  <FaImage />
                  <input
                    type="file"
                    hidden
                    onChange={(e) => handleImageUpload(e, cafe.id)}
                  />
                </label>

              </div>



              <div className={styles.cafeDetails}>

                <h3>{cafe.cafeName}</h3>

                <p>{cafe.street}, {cafe.city}</p>

                <p>{cafe.state} - {cafe.pincode}</p>

                <span className={styles.timing}>
                  {cafe.openingTime} - {cafe.closingTime}
                </span>



                <div className={styles.actions}>

                  <button
                    className={styles.view}
                    onClick={() =>
                      navigate(`/owner/cafe/${cafe.id}/dashboard`)
                    }
                  >
                    <FaEye />
                  </button>

                  <button className={styles.edit}>
                    <FaEdit />
                  </button>

                  <button
                    className={styles.delete}
                    onClick={() => handleDelete(cafe.id)}
                  >
                    <FaTrash />
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>

  );
};

export default OwnerMyCafes;