import React, { useState } from "react";
import "./OwnerRegisterCafe.css";
import { useNavigate } from "react-router-dom";

const OwnerRegisterCafe = () => {
  const navigate = useNavigate();

  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    // Basic Info
    cafeName: "",
    ownerName: "",
    contactNumber: "",
    email: "",
    openingTime: "",
    closingTime: "",

    // Address
    street: "",
    city: "",
    state: "",
    pincode: "",

    // Business
    businessType: "",
    fssaiLicenseNumber: "",
    gstNumber: "",

    // Bank
    accountHolderName: "",
    accountNumber: "",
    ifscCode: "",
    upiId: "",

    // Services
    hasHomeDelivery: false,
    hasTakeaway: false,
    hasDineIn: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("You are not logged in!");
      return;
    }

    const response = await fetch(
      "http://localhost:8080/api/owner/cafes",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      }
    );

    if (!response.ok) {
      const errorMessage=await response.text();
      alert(errorMessage);
      return;
    }

    const data = await response.json();

    alert("Cafe registered successfully!");

    console.log("Saved Cafe:", data);
    navigate("/owner/my-cafes");

    // OPTIONAL: reset form
    setFormData({
      cafeName: "",
      street: "",
      city: "",
      state: "",
      pincode: "",
      description: "",
      openingTime: "",
      closingTime: "",
      hasWifi: false,
      hasParking: false,
    });

  } catch (error) {
    console.error(error);
    alert("Error registering cafe");
  }
};
  return (
    <div className="cafe-register-page">
      <div className="cafe-card">
        <h2>Register Your Cafe</h2>
        <p className="step-text">Step {step} of 4</p>

        {/* STEP 1 – BASIC INFO */}
        {step === 1 && (
          <div className="form-grid">

  <input name="cafeName" placeholder="Cafe Name" value={ formData.cafeName } onChange={handleChange} />
  <input name="ownerName" placeholder="Owner Name" value={ formData.ownerName } onChange={handleChange} />

  <input name="contactNumber" placeholder="Contact Number" value={ formData.contactNumber } onChange={handleChange} />
  <input name="email" placeholder="Email" value={ formData.email } onChange={handleChange} />

  <div className="floating-input">
    <input
      type="time"
      name="openingTime"
      value={formData.openingTime}
      onChange={handleChange}
      required
    />
    <label>Opening Time</label>
  </div>

  <div className="floating-input">
    <input
      type="time"
      name="closingTime"
      value={formData.closingTime}
      onChange={handleChange}
      required
    />
    <label>Closing Time</label>
  </div>

</div>
        )}

        {/* STEP 2 – ADDRESS */}
        {step === 2 && (
          <div className="form-grid">
            <input name="street" placeholder="Street" value={ formData.street } onChange={handleChange} />
            <input name="city" placeholder="City" value={ formData.city } onChange={handleChange} />
            <input name="state" placeholder="State" value={ formData.state } onChange={handleChange} />
            <input name="pincode" placeholder="Pincode" value={ formData.pincode } onChange={handleChange} />
          </div>
        )}

        {/* STEP 3 – BUSINESS DETAILS */}
        {step === 3 && (
          <div className="form-grid">
            <input name="businessType" placeholder="Business Type" value={ formData.businessType } onChange={handleChange} />
            <input name="fssaiLicenseNumber" placeholder="FSSAI License Number" value={ formData.fssaiLicenseNumber } onChange={handleChange} />
            <input name="gstNumber" placeholder="GST Number (Optional)" value={ formData.gstNumber } onChange={handleChange} />
          </div>
        )}

        {/* STEP 4 – BANK + SERVICES */}
        {step === 4 && (
          <div className="form-grid">
            <input name="accountHolderName" placeholder="Account Holder Name" value={ formData.accountHolderName } onChange={handleChange} />
            <input name="accountNumber" placeholder="Account Number" value={ formData.accountNumber } onChange={handleChange} />
            <input name="ifscCode" placeholder="IFSC Code" value={ formData.ifscCode } onChange={handleChange} />
            <input name="upiId" placeholder="UPI ID (Optional)" value={ formData.upiId } onChange={handleChange} />

            <div className="checkbox-group">
              <label>
                <input type="checkbox" name="hasHomeDelivery"  onChange={handleChange} />
                Home Delivery
              </label>

              <label>
                <input type="checkbox" name="hasTakeaway" onChange={handleChange} />
                Takeaway
              </label>

              <label>
                <input type="checkbox" name="hasDineIn" onChange={handleChange} />
                Dine In
              </label>
            </div>
          </div>
        )}

        <div className={`form-actions ${step === 1 ? "step-one" : ""}`}>
          {step > 1 && (
            <button className="btn secondary" onClick={prevStep}>
              ← Back
            </button>
          )}

          {step < 4 ? (
            <button className="btn primary" onClick={nextStep}>
              Next →
            </button>
          ) : (
            <button className="btn primary" onClick={handleSubmit}>
              Submit
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OwnerRegisterCafe;