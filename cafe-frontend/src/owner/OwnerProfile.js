import React, { useState } from "react";

const OwnerProfile = () => {
  const [profile, setProfile] = useState({
    cafeName: "",
    startedYear: "",
    location: "",
    contact: ""
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const saveProfile = () => {
    alert("Profile saved (backend later)");
  };

  return (
    <div>
      <h2>Complete Cafe Profile</h2>

      <input name="cafeName" placeholder="Cafe Name" onChange={handleChange} /><br/><br/>
      <input name="startedYear" placeholder="Started Year" onChange={handleChange} /><br/><br/>
      <input name="location" placeholder="Location" onChange={handleChange} /><br/><br/>
      <input name="contact" placeholder="Contact Number" onChange={handleChange} /><br/><br/>

      <button onClick={saveProfile}>Save</button>
    </div>
  );
};

export default OwnerProfile;