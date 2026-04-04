import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./StaffManagement.css";

const StaffManagement = () => {

const { role, cafeId }=useParams();
const navigate = useNavigate();


return (

<div className="staff-page">

<div className="staff-card">

<h2 className="staff-title">
  Staff Registration - {role?.toUpperCase()}
</h2>

<div style={{
display:"flex",
justifyContent:"center",
gap:"30px",
marginTop:"40px"
}}>

<button
className="btn-primary"
onClick={()=>navigate(`/owner/cafe/${cafeId}/staff/register/chef`)}
>
Add Chef
</button>

<button
className="btn-primary"
onClick={()=>navigate(`/owner/cafe/${cafeId}/staff/register/waiter`)}
>
Add Waiter
</button>

</div>

</div>

</div>

);

};

export default StaffManagement;