import React from "react";
import Main from "../assets/Main.png";
import { BiHome, BiUser, BiSearch   } from "react-icons/bi";
import { LiaBoxOpenSolid } from "react-icons/lia";
import { FiUserCheck } from "react-icons/fi";
import { CiSettings } from "react-icons/ci";
import { IoIosLogOut } from "react-icons/io";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const Sidebar = () => {

 const navigate = useNavigate();

  const logout=()=> {
    localStorage.removeItem("user");
    navigate("/login");
  }

  const isActive = ({ isActive }) =>
    `flex items-center text-sm  font-medium px-4 py-3 rounded-lg transition-all
       ${isActive
         ? "bg-[linear-gradient(90deg,#3F8F5B_0%,#1B7E48_45%,#155F38_100%)] text-white"
         : "text-[#353B41] hover:bg-gray-100"}`;

  return (

    <div className="w-50 lg:w-64 h-screen bg-white border-r border-[#DEE2E6] flex flex-col justify-between">

      <div> 
        <div className="flex items-center gap-2 p-4 border-b border-[#DEE2E6] justify-center">
          <img src={Main} alt="Main" className="w-20" />
          <p className="text-3xl font-semibold text-[#27363B]">nRol</p>
        </div>
        <ul className="flex flex-col gap-6 p-4 mt-7">
          <NavLink to="/Dashboard" className={isActive}>
            <BiHome className="mr-3 text-base lg:text-xl" /> Dashboard
          </NavLink>

          <NavLink to="/All Candidates" className={isActive}>
            <BiUser className="mr-3 text-base lg:text-xl" /> All Candidates 
          </NavLink>

          <NavLink to="/AI Agent" className={isActive}>
            <BiSearch className="mr-3 text-base lg:text-xl" /> AI Agent
          </NavLink>

          <NavLink to="/Interview" className={isActive}>
            <LiaBoxOpenSolid className="mr-3 text-base lg:text-xl" /> Interview
          </NavLink>

          <NavLink to="/Hired Candidates" className={isActive}>
            <FiUserCheck className="mr-3 text-base lg:text-xl" /> Hired Candidates
          </NavLink>  
          <NavLink to="/Settings" className={isActive}>
            <CiSettings className="mr-3 text-base lg:text-xl" /> Settings
          </NavLink>
        </ul>
      </div>

      <div className="border-t border-[#DEE2E6] p-6 text-start text-red-500 cursor-pointer text-sm lg:text-lg font-medium" onClick={logout}>
        <IoIosLogOut className="inline mr-2 " /> Logout
      </div>
    </div>
  );
};

export default Sidebar;
