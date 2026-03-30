import React, { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";

function Dashboard(){

const [expenses, setExpenses] = useState([]);

const categoryChartRef = useRef(null);
const dailyChartRef = useRef(null);

const categoryChartInstance = useRef(null);
const dailyChartInstance = useRef(null);


// ================= LOAD DATA =================
useEffect(() => {

fetch("http://localhost:8080/expenses")
.then(res => res.json())
.then(data => {

const user = JSON.parse(localStorage.getItem("user"));

if(!user){
setExpenses([]);
return;
}

// ✅ FILTER USER DATA
const filtered = data.filter(e => e.email === user.email);

setExpenses(filtered);

})
.catch(err => console.error(err));

}, []);


// ================= CHARTS =================
useEffect(() => {

if(expenses.length === 0) return;

// MAPS
let categoryMap = {};
let dateMap = {};

expenses.forEach(exp=>{
categoryMap[exp.category] = (categoryMap[exp.category] || 0) + Number(exp.amount);
dateMap[exp.date] = (dateMap[exp.date] || 0) + Number(exp.amount);
});

// DESTROY OLD CHARTS (VERY IMPORTANT)
if(categoryChartInstance.current){
categoryChartInstance.current.destroy();
}
if(dailyChartInstance.current){
dailyChartInstance.current.destroy();
}


// ================= CATEGORY PIE =================
categoryChartInstance.current = new Chart(categoryChartRef.current,{
type:"pie",
data:{
labels:Object.keys(categoryMap),
datasets:[{
data:Object.values(categoryMap)
}]
}
});


// ================= DAILY BAR =================
dailyChartInstance.current = new Chart(dailyChartRef.current,{
type:"bar",
data:{
labels:Object.keys(dateMap),
datasets:[{
label:"Daily Spending",
data:Object.values(dateMap)
}]
}
});

}, [expenses]);


// ================= ANALYTICS =================
let total = 0;
let dateMap = {};

expenses.forEach(exp=>{
total += Number(exp.amount);
dateMap[exp.date] = (dateMap[exp.date] || 0) + Number(exp.amount);
});

let maxDay = "-";
let minDay = "-";

if(Object.keys(dateMap).length > 0){
maxDay = Object.keys(dateMap).reduce((a,b)=>dateMap[a]>dateMap[b]?a:b);
minDay = Object.keys(dateMap).reduce((a,b)=>dateMap[a]<dateMap[b]?a:b);
}


// ================= AI INSIGHT =================
function getAIInsight(){

if(expenses.length === 0){
return "No data available";
}

let categoryMap = {};

expenses.forEach(e=>{
categoryMap[e.category] = (categoryMap[e.category] || 0) + Number(e.amount);
});

let topCategory = Object.keys(categoryMap).reduce((a,b)=>
categoryMap[a] > categoryMap[b] ? a : b
);

return `💡 You spend most on ${topCategory}. Try reducing it!`;

}


// ================= UI =================
return (
<div>

<h1>Dashboard Overview</h1>

{/* CARDS */}
<div style={{display:"flex", gap:"20px", marginBottom:"20px"}}>

<div style={card}>Total: ₹{total}</div>
<div style={card}>Max Day: {maxDay}</div>
<div style={card}>Min Day: {minDay}</div>

</div>

{/* AI */}
<div style={aiBox}>
{getAIInsight()}
</div>


{/* CHARTS */}
<div style={{display:"flex", gap:"20px", marginTop:"20px"}}>

<div style={{width:"400px", height:"300px"}}>
<canvas ref={categoryChartRef}></canvas>
</div>

<div style={{width:"400px", height:"300px"}}>
<canvas ref={dailyChartRef}></canvas>
</div>

</div>

</div>
);

}

export default Dashboard;


// ================= STYLES =================

const card = {
background:"white",
padding:"20px",
borderRadius:"10px",
boxShadow:"0 5px 15px rgba(0,0,0,0.1)"
};

const aiBox = {
marginTop:"20px",
padding:"20px",
background:"#e0f2fe",
borderRadius:"10px"
};