

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Expenses from "./components/Expenses";
import Reports from "./components/Reports";
import Login from "./components/Login";
import Register from "./components/Register";

function isAuth(){
  return localStorage.getItem("loggedIn") === "true";
}

function App(){
  return (
    <BrowserRouter>

      {isAuth() ? (
        <div style={{display:"flex"}}>
          <Sidebar />
          <div style={{flex:1, padding:"20px"}}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/expenses" element={<Expenses />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </div>
        </div>
      ) : (
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      )}

    </BrowserRouter>
  );
}

export default App;