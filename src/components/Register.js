import React, { useState } from "react";

function Register(){

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

function register(){

const newUser = { email, password };

let users = JSON.parse(localStorage.getItem("users")) || [];

const exists = users.find(u => u.email === email);

if(exists){
alert("User already exists ❌");
return;
}

users.push(newUser);

localStorage.setItem("users", JSON.stringify(users));

alert("Registered Successfully ✅");

window.location.href = "/login";
}

return (
<div style={box}>

<h2>Register</h2>

<input 
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
style={input}
/>

<input 
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
style={input}
/>

<button onClick={register} style={btn}>Register</button>

</div>
);

}

export default Register;


// styles
const box = {
display:"flex",
flexDirection:"column",
width:"300px",
margin:"100px auto",
gap:"10px"
};

const input = {
padding:"10px",
borderRadius:"8px",
border:"1px solid #ccc"
};

const btn = {
padding:"10px",
background:"#4f46e5",
color:"white",
border:"none",
borderRadius:"8px"
};