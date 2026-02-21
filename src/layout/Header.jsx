import React, { useState,useEffect } from "react";
import { BiBell } from "react-icons/bi";
import { FiChevronLeft } from "react-icons/fi";
import { IoVolumeLowOutline } from "react-icons/io5";
import { RiBox1Line } from "react-icons/ri";


const Header = () => {

  const [name , setName] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.firstName && user.lastName) {
      setName(user.firstName + " " + user.lastName);
    }
  }, []);

  return (
    <div className="h-15 md:h-20 bg-white border-b border-[#DEE2E6] flex items-center justify-between px-8 py-3">

      <div className="flex items-center gap-2 lg:gap-7">

        <RiBox1Line className="text-gray-600 text-lg" />

        <div className="flex items-center gap-4  rounded-full text-xs lg:text-sm text-gray-600">

          <div className="bg-[#ECEDEE] p-2 rounded-full relative">
            <IoVolumeLowOutline />
            <div className="absolute top-1 right-1 bg-[#EF4444] text-white text-xs w-2 h-2 flex items-center justify-center rounded-full"></div>
          </div>
          <div className="text-[9px] md:text-xs lg:text-sm">Your upcoming interview schedule start in 5 mins</div>

          <div className="hidden lg:flex">
            <FiChevronLeft className="text-xl text-gray-500 cursor-pointer" />
          </div>
        </div>

      </div>

      <div className="flex items-center gap-4 lg:gap-8">
        <div className="bg-[#F0F2F4] p-2 rounded-lg relative hidden md:flex">
          <BiBell className="text-sm lg:text-xl text-gray-500 cursor-pointer " />
          <div>
            <span className="absolute -top-1 -right-1 bg-[#155F38] text-white text-[10px] lg:text-xs w-5 h-5 flex items-center justify-center rounded-full">3</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-[10px] lg:text-sm font-medium">{name}</p>
            <p className="text-[10px] lg:text-xs text-gray-500 hidden md:flex">HR Manager</p>
          </div>

          <div className="w-9 h-7 md:h-9 bg-[#155F38] rounded-full flex items-center justify-center text-white text-sm font-semibold">
            {name ? name.charAt(0).toUpperCase() : ""}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
