import React from "react";
import Login from "./auth/Login.jsx";
import CreateAccountName from "./auth/CreateAccountNew.jsx";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./layout/Layout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Users from "./pages/AllCandidates.jsx";
import Search from "./pages/AIAgent.jsx";
import Hired from "./pages/HiredCandidates.jsx";
import Settings from "./pages/Setting.jsx";
import Interview from "./pages/Interview.jsx";

const App = () => {
  return (
    <Router>
      <Routes>
     
        <Route path="/" element={<CreateAccountName />} />
        <Route path="/login" element={<Login />} />

        <Route element={<Layout />}>
          <Route path="/Dashboard" element={<Dashboard />} />
          <Route path="/All Candidates" element={<Users />} />
          <Route path="/AI Agent" element={<Search />} /> 
          <Route path="/Interview" element={<Interview />} />
          <Route path="/Hired Candidates" element={<Hired />} />
          <Route path="/Settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
};

export default App;
