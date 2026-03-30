import React, { useEffect, useState } from "react";

function Expenses(){

const [expenses, setExpenses] = useState([]);

const [amount, setAmount] = useState("");
const [category, setCategory] = useState("");
const [description, setDescription] = useState("");
const [date, setDate] = useState("");


// ================= LOAD =================
useEffect(() => {
load();
}, []);

function load(){

fetch("http://localhost:8080/expenses")
.then(res => res.json())
.then(data => {

const user = JSON.parse(localStorage.getItem("user"));

if(!user){
setExpenses([]);
return;
}

// 🔥 FILTER USER DATA
const filtered = data.filter(e => e.email === user.email);

setExpenses(filtered);

})
.catch(err => console.error(err));

}


// ================= ADD =================
function add(){

if(!amount || !category || !date){
alert("Fill all fields");
return;
}

const user = JSON.parse(localStorage.getItem("user"));

if(!user){
alert("User not found");
return;
}

const expense = {
amount: Number(amount),
category,
description,
date,
email: user.email   // 🔥 IMPORTANT
};

fetch("http://localhost:8080/expenses",{
method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(expense)
})
.then(res => res.json())
.then(() => {

alert("✅ Expense Added");

// clear inputs
setAmount("");
setCategory("");
setDescription("");
setDate("");

// reload
load();

})
.catch(err => console.error(err));

}


// ================= DELETE =================
function deleteExpense(id){

fetch(`http://localhost:8080/expenses/${id}`,{
method:"DELETE"
})
.then(() => {
alert("❌ Deleted");
load();
})
.catch(err => console.error(err));

}


// ================= UI =================
return (
<div>

<h1 style={{marginBottom:"20px"}}>Expenses</h1>

{/* ADD BOX */}
<div style={{
display:"grid",
gridTemplateColumns:"repeat(5,1fr)",
gap:"10px",
marginBottom:"30px"
}}>

<input 
placeholder="Amount"
value={amount}
onChange={(e)=>setAmount(e.target.value)}
style={inputStyle}
/>

<input 
placeholder="Category"
value={category}
onChange={(e)=>setCategory(e.target.value)}
style={inputStyle}
/>

<input 
placeholder="Description"
value={description}
onChange={(e)=>setDescription(e.target.value)}
style={inputStyle}
/>

<input 
type="date"
value={date}
onChange={(e)=>setDate(e.target.value)}
style={inputStyle}
/>

<button onClick={add} style={addBtn}>
+ Add
</button>

</div>


{/* TABLE */}
<h2>Recent Expenses</h2>

<table style={tableStyle}>

<thead>
<tr>
<th>Amount</th>
<th>Category</th>
<th>Description</th>
<th>Date</th>
<th>Action</th>
</tr>
</thead>

<tbody>
{expenses.map((exp)=>(
<tr key={exp.id}>
<td>₹{exp.amount}</td>
<td>{exp.category}</td>
<td>{exp.description}</td>
<td>{exp.date}</td>
<td>
<button onClick={()=>deleteExpense(exp.id)} style={deleteBtn}>
Delete
</button>
</td>
</tr>
))}
</tbody>

</table>

</div>
);

}

export default Expenses;


// ================= STYLES =================

const inputStyle = {
padding:"12px",
borderRadius:"8px",
border:"1px solid #ddd"
};

const addBtn = {
background:"#4f46e5",
color:"white",
border:"none",
borderRadius:"8px",
cursor:"pointer"
};

const deleteBtn = {
background:"#ef4444",
color:"white",
border:"none",
padding:"6px 12px",
borderRadius:"6px",
cursor:"pointer"
};

const tableStyle = {
width:"100%",
marginTop:"20px",
borderCollapse:"collapse",
background:"white"
};