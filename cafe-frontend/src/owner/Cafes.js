import React, { useState } from "react";

const Cafes = () => {
  const [cafes, setCafes] = useState([]);

  const addCafe = () => {
    setCafes([...cafes, { name: "New Cafe" }]);
  };

  return (
    <div>
      <h2>My Cafes</h2>
      <button onClick={addCafe}>Add Cafe</button>

      <ul>
        {cafes.map((cafe, i) => (
          <li key={i}>{cafe.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default Cafes;