import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./StaffRegistration.css";
import api from "../services/api";

export default function Signup() {
  
  const navigate = useNavigate();
  const { role, cafeId}=useParams();

  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    role:role?.toUpperCase(),cafeId:cafeId,

    personalDetails: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      contactNo: "",
      gender: "",
      maritalStatus: "",
      dob:"",
    },

    address: {
      street: "",
      city: "",
      state: "",
      pincode: "",
    },

    academicInfoList: [
      {
        institutionName: "",
        degree: "",
        passingYear: "",
        grade: "",
        gradeInPercentage: "",
      },
    ],

    workExperienceList: [
      {
        companyName: "",
        designation: "",
        startDate: "",
        endDate: "",
        currentlyWorking: false,
        ctc: "",
        reasonForLeaving: "",
      },
    ],

    governmentProof: {
      idType: "",
      idNumber: "",
      document: null,
    },
  });

  /* ================= HANDLERS ================= */

  const handleNestedChange = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value,
      },
    }));
  };

  const handleListChange = (section, index, field, value) => {
    const updatedList = [...formData[section]];
    updatedList[index][field] = value;
    setFormData(prev => ({ ...prev, [section]: updatedList }));
  };

  const addItem = section => {
    const newItem =
      section === "academicInfoList"
        ? {
            institutionName: "",
            degree: "",
            passingYear: "",
            grade: "",
            gradeInPercentage: "",
          }
        : {
            companyName: "",
            designation: "",
            startDate: "",
            endDate: "",
            currentlyWorking: false,
            ctc: "",
            reasonForLeaving: "",
          };

    setFormData(prev => ({
      ...prev,
      [section]: [...prev[section], newItem],
    }));
  };

  const removeItem = (section, index) => {
    if (formData[section].length === 1) return;
    setFormData(prev => ({
      ...prev,
      [section]: prev[section].filter((_, i) => i !== index),
    }));
  };

  const handleNext = () => setStep(step + 1);
  const handleBack = () => {
    if (step === 1) navigate("/");
    else setStep(step - 1);
  };

  const handleSubmit = async () => {
  try {
    const payload = {
  role: role?.toUpperCase(),
  cafeId: cafeId,

      personalDetails: {
        firstName: formData.personalDetails.firstName,
        lastName: formData.personalDetails.lastName,
        email: formData.personalDetails.email,
        phone: formData.personalDetails.phone,
        contactNo: formData.personalDetails.contactNo,
        gender: formData.personalDetails.gender,
        maritalStatus: formData.personalDetails.maritalStatus,
        dob: formData.personalDetails.dob,
      },

      address: {
        street: formData.address.street,
        city: formData.address.city,
        state: formData.address.state,
        pincode: formData.address.pincode,
      },

      academicInfoList:
        
           formData.academicInfoList.map(a => ({
              institutionName: a.institutionName,
              degree: a.degree,
              passingYear: Number(a.passingYear),
              grade: a.grade,
              gradeInPercentage: Number(a.gradeInPercentage),
            })),

      workExperienceList:
         formData.workExperienceList.map(w => ({
              companyName: w.companyName,
              designation: w.designation,
              startDate: w.startDate || null,
              endDate: w.currentlyWorking ? null : w.endDate,
              currentlyWorking: w.currentlyWorking,
              ctc: Number(w.ctc),
              reasonForLeaving: w.reasonForLeaving,
            })),

      governmentProof: {
        idType: formData.governmentProof.idType,
        idNumber: formData.governmentProof.idNumber,
        documentPath: "uploaded-later",
      },
    };

    console.log("Signup Payload:", payload);

    await api.post("/api/staff/register", payload);

    alert("Staff registration successful! Waiting for  approval.");
    navigate("/login");
  } catch (error) {
    console.error(error);
    alert(error.response?.data || "Staff Registration  failed");
  }
};

    

  const progressWidth =
    step === 1 ? "20%" :
    step === 2 ? "40%" :
    step === 3 ? "60%" :
    step === 4 ? "80%" : "100%";

  /* ================= UI ================= */

  return (
    <div className="signup-page">
      <div className="signup-card">
        <div className="signup-image"></div>

        <div className="signup-form">
          <h1>Create Account</h1>
<p className="role">Role: {role?.toUpperCase()}</p>

          <div className="progress-bar">
            <span style={{ width: progressWidth }}></span>
          </div>

          {/* STEP 1 – PERSONAL DETAILS */}
          {step === 1 && (
            <>
              <h2>Personal Details</h2>

              <div className="row">
                <div className="field">
                  <label>First Name *</label>
                  <input
  value={formData.personalDetails.firstName}
  onChange={e =>
    handleNestedChange("personalDetails", "firstName", e.target.value)
  }
/>
                </div>
                <div className="field">
                  <label>Last Name *</label>
                  <input value={formData.personalDetails.lastName} onChange={e => handleNestedChange("personalDetails","lastName",e.target.value)} />
                </div>
              </div>

              <div className="field">
                <label>Email *</label>
                <input 
                value={formData.personalDetails.email}
                onChange={e => handleNestedChange("personalDetails","email",e.target.value)} />
              </div>

              <div className="row">
                <div className="field">
                  <label>Phone *</label>
                  <input 
                  value={formData.personalDetails.phone}
                  onChange={e => handleNestedChange("personalDetails","phone",e.target.value)} />
                </div>
                <div className="field">
                  <label>Contact No *</label>
                  <input 
                  value={formData.personalDetails.contactNo}
                  onChange={e => handleNestedChange("personalDetails","contactNo",e.target.value)} />
                </div>
              </div>

              <div className="row">
                <div className="field">
                  <label>Gender</label>
                  <select 
                  value={formData.personalDetails.gender}
                  onChange={e => handleNestedChange("personalDetails","gender",e.target.value)}>
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="field">
                  <label>Marital Status</label>
                  <select 
                  value={formData.personalDetails.maritalStatus}
                  onChange={e => handleNestedChange("personalDetails","maritalStatus",e.target.value)}>
                    <option value="">Select</option>
                    <option>Single</option>
                    <option>Married</option>
                  </select>
                </div>
                
                <div className="field">
  <label>Date of Birth *</label>
  <input
    type="date"
    value={formData.personalDetails.dob}
    onChange={(e) =>handleNestedChange("personalDetails","dob",e.target.value)}/>
  </div>

              </div>

              <div className="btn-row">
                <button className="back-btn" onClick={handleBack}>Back</button>
                <button className="next-btn" onClick={handleNext}>Next</button>
              </div>
            </>
          )}

          {/* STEP 2 – ADDRESS */}
          
          {step === 2 && (
  <>
    <h2>Address</h2>

    <div className="field">
      <label>Street *</label>
      <input
        value={formData.address.street}
        onChange={e =>
          handleNestedChange("address", "street", e.target.value)
        }
      />
    </div>

    <div className="row">
      <div className="field">
        <label>City *</label>
        <input
          value={formData.address.city}
          onChange={e =>
            handleNestedChange("address", "city", e.target.value)
          }
        />
      </div>

      <div className="field">
        <label>State *</label>
        <input
          value={formData.address.state}
          onChange={e =>
            handleNestedChange("address", "state", e.target.value)
          }
        />
      </div>
    </div>

    <div className="field">
      <label>Pincode *</label>
      <input
        value={formData.address.pincode}
        onChange={e =>
          handleNestedChange("address", "pincode", e.target.value)
        }
      />
    </div>

    <div className="btn-row">
      <button className="back-btn" onClick={handleBack}>Back</button>
      <button className="next-btn" onClick={handleNext}>Next</button>
    </div>
  </>
)}

          {/* STEP 3 – ACADEMIC */}
          {step === 3 && (
            <>
              <h2>Academic Information</h2>

              {formData.academicInfoList.map((edu, i) => (
                <div className="block" key={i}>
                  <div className="block-header">
                    <h4>Qualification {i + 1}</h4>
                    <button className="remove-btn" onClick={() => removeItem("academicInfoList", i)}>−</button>
                  </div>

                  <div className="row">
                    <div className="field">
                      <label>Institution</label>
                      <input
                      value={edu.institutionName}
                       onChange={e => handleListChange("academicInfoList",i,"institutionName",e.target.value)} />
                    </div>
                    <div className="field">
                      <label>Degree</label>
                      <input 
                      value={edu.degree}
                      onChange={e => handleListChange("academicInfoList",i,"degree",e.target.value)} />
                    </div>
                  </div>

                  <div className="row">
                    <div className="field">
                      <label>Passing Year</label>
                      <input 
                      value={edu.passingYear}
                      onChange={e => handleListChange("academicInfoList",i,"passingYear",e.target.value)} />
                    </div>
                    <div className="field">
                      <label>Grade</label>
                      <input 
                      value={edu.grade}
                      onChange={e => handleListChange("academicInfoList",i,"grade",e.target.value)} />
                    </div>
                    <div className="field">
                      <label>Percentage</label>
                      <input 
                      value={edu.gradeInPercentage}
                      onChange={e => handleListChange("academicInfoList",i,"gradeInPercentage",e.target.value)} />
                    </div>
                  </div>
                </div>
              ))}

              <button className="add-btn" onClick={() => addItem("academicInfoList")}>+ Add Qualification</button>

              <div className="btn-row">
                <button className="back-btn" onClick={handleBack}>Back</button>
                <button className="next-btn" onClick={handleNext}>Next</button>
              </div>
            </>
          )}

          {/* STEP 4 – WORK EXPERIENCE */}
          {step === 4 && (
            <>
              <h2>Work Experience</h2>

              {formData.workExperienceList.map((job, i) => (
                <div className="block" key={i}>
                  <div className="block-header">
                    <h4>Experience {i + 1}</h4>
                    <button className="remove-btn" onClick={() => removeItem("workExperienceList", i)}>−</button>
                  </div>

                  <div className="row">
                    <div className="field">
                      <label>Company</label>
                      <input 
                      value={job.companyName}
                      onChange={e => handleListChange("workExperienceList",i,"companyName",e.target.value)} />
                    </div>
                    <div className="field">
                      <label>Designation</label>
                      <input 
                      value={job.designation}
                      onChange={e => handleListChange("workExperienceList",i,"designation",e.target.value)} />
                    </div>
                  </div>

                  <div className="row">
                    <div className="field">
                      <label>Start Date</label>
                      <input type="date"
                      value={job.startDate || ""}
                       onChange={e => handleListChange("workExperienceList",i,"startDate",e.target.value)} />
                    </div>
                    <div className="field">
                      <label>End Date</label>
                      <input type="date"
                      value={job.endDate || ""}
                       disabled={job.currentlyWorking}
                        onChange={e => handleListChange("workExperienceList",i,"endDate",e.target.value)} />
                    </div>
                  </div>

                  <div className="row">
                    <div className="field checkbox-field">
                      <label>
                        <input type="checkbox"
                        checked={job.currentlyWorking}
                          onChange={e => handleListChange("workExperienceList",i,"currentlyWorking",e.target.checked)} />
                        Currently Working
                      </label>
                    </div>

                    <div className="field">
                      <label>CTC (LPA)</label>
                      <input 
                      value={job.ctc}
                      onChange={e => handleListChange("workExperienceList",i,"ctc",e.target.value)} />
                    </div>
                  </div>

                  {!job.currentlyWorking && (
                    <div className="field">
                      <label>Reason for Leaving</label>
                      <input 
                      value={job.reasonForLeaving}
                      onChange={e => handleListChange("workExperienceList",i,"reasonForLeaving",e.target.value)} />
                    </div>
                  )}
                </div>
              ))}

              <button className="add-btn" onClick={() => addItem("workExperienceList")}>+ Add Experience</button>

              <div className="btn-row">
                <button className="back-btn" onClick={handleBack}>Back</button>
                <button className="next-btn" onClick={handleNext}>Next</button>
              </div>
            </>
          )}

          {/* STEP 5 – GOVT PROOF */}
          {step === 5 && (
            <>
              <h2>Government Proof</h2>

              <div className="field">
                <label>ID Type</label>
                <select onChange={e => handleNestedChange("governmentProof","idType",e.target.value)}>
                  <option value="">Select</option>
                  <option>Aadhar</option>
                  <option>PAN</option>
                  <option>Passport</option>
                </select>
              </div>

              <div className="field">
                <label>ID Number</label>
                <input onChange={e => handleNestedChange("governmentProof","idNumber",e.target.value)} />
              </div>

              <div className="field">
                <label>Upload Document</label>
                <input type="file"
                  onChange={e => handleNestedChange("governmentProof","document",e.target.files[0])} />
              </div>

              <div className="btn-row">
                <button className="back-btn" onClick={handleBack}>Back</button>
                <button className="next-btn" onClick={handleSubmit}>Create Account</button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}