import React from "react";

const MenuItems = () => {

const menu = [
{ id:1, name:"Burger", price:120 },
{ id:2, name:"Pizza", price:250 },
{ id:3, name:"Coffee", price:80 }
];

return(

<div>

<h2>Menu Items</h2>

<table>

<thead>
<tr>
<th>Name</th>
<th>Price</th>
</tr>
</thead>

<tbody>

{menu.map(item=>(
<tr key={item.id}>
<td>{item.name}</td>
<td>₹{item.price}</td>
</tr>
))}

</tbody>

</table>

</div>

)
}

export default MenuItems;