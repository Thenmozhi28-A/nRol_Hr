import React from 'react'
import Header from "..//assets/Header.png";
import Button from '../components/Button';
import { IoAddSharp } from "react-icons/io5";
import { GoArrowRight } from "react-icons/go";
import DashboardCard from '../components/DashboardCard';
import { FiUsers } from "react-icons/fi";
import { LiaBoxOpenSolid } from "react-icons/lia";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FiMessageCircle } from "react-icons/fi";
import Card from '../components/Card';


const Dashboard = () => {
  
  return (
    <div className='flex flex-col gap-4'>
    <div className="relative w-full h-40 md:h-30 lg:h-40 rounded-xl overflow-hidden">
      <img
        src={Header}
        alt="Header Background"
        className="w-full h-full object-cover"
      />

      <div className="absolute inset-0 flex flex-col xl:flex-row justify-between items-start cl:items-center p-4 lg:p-6 gap-3 lg:gap-0">
        <div className="flex flex-col ">
          <h1 className="text-base lg:text-2xl font-bold text-[#212529]">Welcome Back Santhosh</h1>
          <p className="text-[#868E96] text-sm lg:text-base font-medium mt-2">
            Here's what's happening with your recruitment today.
          </p>
        </div>

        <div className="flex flex-row gap-3 mt-0 lg:mt-4">
          <Button 
            className="bg-[linear-gradient(90deg,#3F8F5B_0%,#1B7E48_45%,#155F38_100%)] 
                   text-white text-[10px] lg:text-sm xl:text-base font-medium py-2 lg:py-3 px-3 lg:px-6 rounded-lg cursor-pointer flex flex-row items-center gap-2"
           icon={<IoAddSharp />} text="Create New Job"
          />
          <Button
            className="bg-white/90 text-[#6C757D] text-[10px] lg:text-sm xl:text-base font-medium py-2 lg:py-3 px-3 lg:px-6 rounded-lg cursor-pointer flex flex-row items-center gap-2"
          text="Go to candidates"   icon={<GoArrowRight />} 
          />
        </div>
      </div>
    </div>
    <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-3 md:mt-6'>
      <DashboardCard  
        icon={<FiUsers size={20}/>}
        text="Total Jobs"
        number="125"
        subtext="12 new this week"
        color="text-[#0284C7]"  
        bgcolor="bg-[#E0F2FE]"
      />
      <DashboardCard  
        icon={<LiaBoxOpenSolid size={20}/>}
        text="Total Candidates"
        number="567"
        subtext="45 new this week"
        color="text-[#CA8A04]"
        bgcolor="bg-[#FEFCE8]"
      />
      <DashboardCard  
        icon={<FaArrowTrendUp size={20}/>}
        text="Interviews Scheduled"
        number="34"
        subtext="5 new this week"
        color="text-[#9333EA]"
        bgcolor="bg-[#FAF5FF]"
      />
      <DashboardCard
        icon={<FiMessageCircle size={20}/>} 
        text="Offers Made"
        number="12"
        subtext="2 new this week"
        color="text-[#EA580C]"
        bgcolor="bg-[#FFF7ED]"
      />
    </div>

    <div className='grid grid-cols-1 xl:grid-cols-2 gap-6 mt-3 md:mt-6'>
      <Card 
        heading="Upcoming Interviews"
        subtext1="John Smith"
        subtext2="React Developer"
        text="10:00 AM"
        text1="Join"
        subtext3="Emily Johnson"
        subtext4="UI/UX Designer"
        text2="11:30 AM"
        text3="Join"
        subtext5="Michael Brown"
        subtext6="Backend Developer"
        text4="2:00 PM"
        text5="Join"
      />
    <Card
        heading="Recent AI Role Matches"
        subtext1="React Developer"
        subtext2="8 candidates matched"
        text="React"
        text1="Join"
        subtext3="Python Backend Engineer"
        subtext4="12 candidates matched"
        text2="Python"
        text3="Join"
        subtext5="UI/UX Designer"
        subtext6="6 candidates matched"
        text4="UI/UX"
        text5="Join"
      />
    </div>
</div>
  )
}

export default Dashboard