import React, { useEffect, useRef, useState } from "react";
import Chart from "chart.js/auto";

function Reports(){

const [expenses, setExpenses] = useState([]);

const lineRef = useRef(null);
const barRef = useRef(null);

const lineChart = useRef(null);
const barChart = useRef(null);


// ================= LOAD DATA =================
useEffect(()=>{

fetch("http://localhost:8080/expenses")
.then(res=>res.json())
.then(data=>{
const user = JSON.parse(localStorage.getItem("user"));

if(!user){
setExpenses([]);
return;
}

// ✅ USER FILTER
const filtered = data.filter(e => e.email === user.email);

setExpenses(filtered);
});

}, []);


// ================= CHARTS =================
useEffect(()=>{

if(expenses.length === 0) return;

// MONTHLY MAP
let monthMap = {};
let categoryMap = {};

expenses.forEach(e=>{

// monthly (yyyy-mm)
const month = e.date.substring(0,7);
monthMap[month] = (monthMap[month] || 0) + Number(e.amount);

// category
categoryMap[e.category] = (categoryMap[e.category] || 0) + Number(e.amount);

});

// destroy old
if(lineChart.current) lineChart.current.destroy();
if(barChart.current) barChart.current.destroy();


// ================= LINE CHART =================
lineChart.current = new Chart(lineRef.current,{
type:"line",
data:{
labels:Object.keys(monthMap),
datasets:[{
label:"Monthly Spending",
data:Object.values(monthMap),
tension:0.3
}]
}
});


// ================= BAR CHART =================
barChart.current = new Chart(barRef.current,{
type:"bar",
data:{
labels:Object.keys(categoryMap),
datasets:[{
label:"Category Spending",
data:Object.values(categoryMap)
}]
}
});

},[expenses]);


// ================= DOWNLOAD CSV =================
function downloadCSV(){

if(expenses.length === 0){
alert("No data to download");
return;
}

let csv = "Amount,Category,Description,Date\n";

expenses.forEach(e=>{
csv += `${e.amount},${e.category},${e.description},${e.date}\n`;
});

// create file
const blob = new Blob([csv], { type: "text/csv" });
const url = window.URL.createObjectURL(blob);

const a = document.createElement("a");
a.href = url;
a.download = "spendwise_report.csv";
a.click();

}


// ================= UI =================
return (
<div>

<h1>Reports</h1>
<p style={{color:"#64748b"}}>Smart financial trends 📊</p>

{/* DOWNLOAD BUTTON */}
<button onClick={downloadCSV} style={downloadBtn}>
⬇ Download Report
</button>


{/* CHARTS */}
<div style={chartContainer}>

<div style={chartBox}>
<h3>Monthly Trend</h3>
<canvas ref={lineRef}></canvas>
</div>

<div style={chartBox}>
<h3>Category Analysis</h3>
<canvas ref={barRef}></canvas>
</div>

</div>

</div>
);

}

export default Reports;


// ================= STYLES =================

const chartContainer = {
display:"flex",
gap:"20px",
marginTop:"20px"
};

const chartBox = {
background:"white",
padding:"20px",
borderRadius:"15px",
boxShadow:"0 8px 20px rgba(0,0,0,0.08)",
width:"400px"
};

const downloadBtn = {
marginTop:"15px",
padding:"10px 15px",
background:"linear-gradient(135deg,#4f46e5,#9333ea)",
color:"white",
border:"none",
borderRadius:"8px",
cursor:"pointer"
};