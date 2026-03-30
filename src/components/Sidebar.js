import { Link } from "react-router-dom";

function Sidebar(){

function logout(){
localStorage.clear();
window.location.href="/login";
}

return (
<div style={{width:"200px",background:"#1e293b",color:"white",height:"100vh",padding:"20px"}}>

<h2>SpendWise</h2>

<ul style={{listStyle:"none"}}>
<li><Link to="/" style={link}>Dashboard</Link></li>
<li><Link to="/expenses" style={link}>Expenses</Link></li>
<li><Link to="/reports" style={link}>Reports</Link></li>
</ul>

<button onClick={logout}>Logout</button>

</div>
);
}

export default Sidebar;

const link={color:"white",textDecoration:"none"};