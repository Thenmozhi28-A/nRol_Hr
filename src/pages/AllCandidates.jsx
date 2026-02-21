import React from 'react'
import Button from '../components/Button'
import CardCandidate from '../components/CardCandidate'
import { FiUser } from "react-icons/fi";
import { MdOutlineStarOutline } from "react-icons/md";
import { MdOutlineInbox } from "react-icons/md";
import { IoIosTimer } from "react-icons/io";
import { CiFilter } from "react-icons/ci";
import { CiSearch } from "react-icons/ci";
import { CiStar } from 'react-icons/ci';
import { useState } from 'react';

const AllCandidates = () => {

const [search, setSearch] = useState("");

const candidateData = [
  {
    id: 1,
    name: "John Smith",
    role: "React Developer",
    location: "Chennai , India",
    experience: "2 yrs experience",
    rating: "9.2",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    skills: ["React", "JavaScript", "Node.js"]
  },
  {
    id: 2,
    name: "Emily Davis",
    role: "Python Backend Engineer",
    location: "Bangalore, India",
    experience: "5 yrs experience",
    rating: "6.2",
    image: "https://randomuser.me/api/portraits/women/75.jpg",
    skills: ["Python", "Django", "React"]
  },
  {
    id: 3,
    name: "Michael Chen",
    role: "UI/UX Designer",
    location: "Mumbai, India",
    experience: "2 yrs experience",
    rating: "5.2",
    image: "https://randomuser.me/api/portraits/women/50.jpg",
    skills: ["UI", "UX", "Figma"]
  }
];

const searchValue = search.toLowerCase().trim();

const filteredCandidates = candidateData.filter((candidate) => {
  return (
    candidate.name.toLowerCase().includes(searchValue) ||
    candidate.role.toLowerCase().includes(searchValue) ||
    candidate.location.toLowerCase().includes(searchValue) ||
    candidate.skills.some((skill) =>
      skill.toLowerCase().includes(searchValue)
    )
  );
});

  return (
    <div className='flex flex-col gap-6'>
      <div className='flex flex-col md:flex-row gap-4 md:gap-0 justify-between items-start md:items-center'>
        <div className='flex flex-col gap-2'>
          <h1 className='text-[#212529] font-bold text-lg lg:text-2xl'>All Candidates</h1>
          <p className='text-[#868E96] text-xs lg:text-base font-medium'>Update your password regularly to keep your account secure</p>
        </div>
        <div>
          <Button text="User AI Agent" className="bg-[linear-gradient(90deg,#3F8F5B_0%,#1B7E48_45%,#155F38_100%)] text-white text-[10px] lg:text-sm font-medium py-2 px-4 rounded-lg cursor-pointer" />
        </div>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-2 md:mt-6'>
        <CardCandidate
          icon={<FiUser size={24} />}
          bgcolor="bg-[#E0F2FE]"
          text="Total Candidates"
          subtext="50"
          textColor="text-[#0284C7]"
        />
        <CardCandidate
          icon={<MdOutlineStarOutline size={24} />}
          bgcolor="bg-[#FEFCE8]"
          text="Total Shortlisted"
          subtext="12"
          textColor="text-[#CA8A04]"
        />
        <CardCandidate
          icon={<MdOutlineInbox size={24} />}
          bgcolor="bg-[#FAF5FF]"
          text="Total Applications"
          subtext="5"
          textColor="text-[#9333EA]"
        />
        <CardCandidate
          icon={<IoIosTimer size={24} />}
          bgcolor="bg-[#FFF7ED]"
          text="Total Interviews"
          subtext="0"
          textColor="text-[#EA580C]"
        />

      </div>

      <div className="flex flex-row justify-between gap-5 mt-3">

        <div className="w-full relative">
          <CiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl pointer-events-none" />

          <input
            placeholder="Search candidates by names, skills, or location"
            className="border border-[#DEE2E6] w-full p-3 pl-10 rounded-lg 
                 outline-none focus:outline-none focus:ring-0 focus:ring-offset-0 
                 focus:border-[#DEE2E6] shadow-none focus:shadow-none" onChange={(e) => setSearch(e.target.value)} value={search}
          />
        </div>

        <div className="flex items-center gap-2 border border-[#DEE2E6] p-3 rounded-lg 
                  text-[#353B41] text-sm font-medium cursor-pointer hover:bg-gray-50">
          <CiFilter className="text-lg" />
          Filter
        </div>
      </div>

      <div className='border border-[#DEE2E6] rounded-lg p-6 flex flex-col gap-6 mt-3'>
        <div className=' font-medium text-[13px] flex flex-col xl:flex-row gap-6 xl:gap-0 justify-between pb-4 border-b border-[#DEE2E6]'>
          <p className='flex flex-row gap-2 text-[#868E96]'>Nrol Banks <div className='bg-[#F3F4F6]  rounded-full w-5 text-center text-[#212529]'>3</div></p>
          <p className='flex flex-row gap-2 text-[#868E96]'>Selected <div className='bg-[#F3F4F6]  rounded-full w-5 text-center text-[#212529]'>2</div></p>
          <p className='flex flex-row gap-2 text-[#868E96]'>Reviewer <div className='bg-[#F3F4F6] rounded-full w-5 text-center text-[#212529]'>1</div></p>
          <p className='flex flex-row gap-2 text-[#868E96]'>Schedule Interview <div className='bg-[#F3F4F6] rounded-full w-5 text-center text-[#212529]'>0</div></p>
          <p className='flex flex-row gap-2 text-[#868E96]'>Invited Interview <div className='bg-[#F3F4F6] rounded-full w-5 text-center text-[#212529]'>0</div></p>
          <p className='flex flex-row gap-2 text-[#868E96]'>Feedback <div className='bg-[#F3F4F6] rounded-full w-5 text-center text-[#212529]'>0</div></p>
          <p className='flex flex-row gap-2 text-[#868E96]'>Decision <div className='bg-[#F3F4F6] rounded-full w-5 text-center text-[#212529]'>0</div></p>
          <p className='flex flex-row gap-2 text-[#868E96]'>Hire <div className='bg-[#F3F4F6] rounded-full w-5 text-center text-[#212529]'>0</div></p>
        </div>

        <div>
          <p className='text-[#ADB5BD] text-sm font-medium'>Showing 3 candidates</p>

          <div className='grid grid-cols-1 xl:grid-cols-3 gap-6'>
          
            {/* <div className='flex flex-col gap-4 border border-[#DEE2E6] rounded-xl p-5 mt-6'>
              <div className=' flex flex-row justify-between items-center'>
                <div className='flex flex-row gap-2'>
                  <img src="https://randomuser.me/api/portraits/men/75.jpg" alt="candidate" className='w-12 h-12 rounded-full mr-4' />
                  <div>
                    <p className='text-[#212529] text-base font-medium'>John Smith</p>
                    <p className='text-[#6B7280] text-xs font-medium'>React Developer</p>
                  </div>
                </div>
                <div className='flex flex-row items-center gap-2'>
                  <CiStar size={16} className='text-[#F97316]' /> <p className='text-[#F97316] font-medium text-sm'> 9.2</p>
                </div>
              </div>
              <div className='text-[#4B5563] font-regular text-sm'>
                <p>Chennai , India</p>
                <p>2 yrs experience</p>
              </div>
              <div className='flex flex-col md:flex-row gap-2 text-[#868E96] font-medium text-sm '>
                <p className='bg-[#F0F2F4] px-3 py-1  rounded-sm'>React</p>
                <p className='bg-[#F0F2F4] px-3 py-1  rounded-sm'>JavaScript</p>
                <p className='bg-[#F0F2F4] px-3 py-1 rounded-sm'>Node.js</p>
              </div>
              <div>
                <div className='flex flex-row gap-2 mt-2'>
                  <Button text="NRol Bank" className=" border border-[#DEE2E6] text-[#868E96] text-[10px] md:text-sm font-medium py-2 px-4 rounded-lg cursor-pointer w-100" />
                  <Button text="View Profile" className="bg-[#F3F4F6] text-[#374151] text-[10px] md:text-sm font-medium py-2 px-4 rounded-lg cursor-pointer w-100" />
                </div>
              </div>
            </div>
            <div className='flex flex-col gap-4 border border-[#DEE2E6] rounded-xl p-5 mt-6'>
              <div className=' flex flex-row justify-between items-center'>
                <div className='flex flex-row gap-2'>
                  <img src="https://randomuser.me/api/portraits/women/75.jpg" alt="candidate" className='w-12 h-12 rounded-full mr-4' />
                  <div>
                    <p className='text-[#212529] text-base font-medium'>Emily Davis</p>
                    <p className='text-[#6B7280] text-xs font-medium'>Python Backend Engineer</p>
                  </div>
                </div>
                <div className='flex flex-row items-center gap-2'>
                  <CiStar size={16} className='text-[#F97316]' /> <p className='text-[#F97316] font-medium text-sm'> 6.2</p>
                </div>
              </div>
              <div className='text-[#4B5563] font-regular text-sm'>
                <p>Bangalore, India</p>
                <p>5 years experience</p>
              </div>
              <div className='flex flex-col md:flex-row gap-2 text-[#868E96] font-medium text-sm '>
                <p className='bg-[#F0F2F4] px-3 py-1  rounded-sm'>React</p>
                <p className='bg-[#F0F2F4] px-3 py-1  rounded-sm'>JavaScript</p>
                <p className='bg-[#F0F2F4] px-3 py-1 rounded-sm'>Node.js</p>
              </div>
              <div>
                <div className='flex flex-row gap-2 mt-2'>
                  <Button text="NRol Bank" className=" border border-[#DEE2E6] text-[#868E96] text-[10px] md:text-sm font-medium py-2 px-4 rounded-lg cursor-pointer w-100" />
                  <Button text="View Profile" className="bg-[#F3F4F6] text-[#374151] text-[10px] md:text-sm font-medium py-2 px-4 rounded-lg cursor-pointer w-100" />
                </div>
              </div>
            </div>
            <div className='flex flex-col gap-4 border border-[#DEE2E6] rounded-xl p-5 mt-6'>
              <div className=' flex flex-row justify-between items-center'>
                <div className='flex flex-row gap-2'>
                  <img src="https://randomuser.me/api/portraits/women/50.jpg" alt="candidate" className='w-12 h-12 rounded-full mr-4' />
                  <div>
                    <p className='text-[#212529] text-base font-medium'>Michael Chen</p>
                    <p className='text-[#6B7280] text-xs font-medium'>UI/UX Designer</p>
                  </div>
                </div>
                <div className='flex flex-row items-center gap-2'>
                  <CiStar size={16} className='text-[#F97316]' /> <p className='text-[#F97316] font-medium text-sm'> 5.2</p>
                </div>
              </div>
              <div className='text-[#4B5563] font-regular text-sm'>
                <p>Mumbai, India</p>
                <p>2 yrs experience</p>
              </div>
              <div className='flex flex-col md:flex-row gap-2 text-[#868E96] font-medium text-sm '>
                <p className='bg-[#F0F2F4] px-3 py-1  rounded-sm'>React</p>
                <p className='bg-[#F0F2F4] px-3 py-1  rounded-sm'>JavaScript</p>
                <p className='bg-[#F0F2F4] px-3 py-1 rounded-sm'>Node.js</p>
              </div>
              <div>
                <div className='flex flex-row gap-2 mt-2'>
                  <Button text="NRol Bank" className=" border border-[#DEE2E6] text-[#868E96] text-[10px] md:text-sm font-medium py-2 px-4 rounded-lg cursor-pointer w-100" />
                  <Button text="View Profile" className="bg-[#F3F4F6] text-[#374151] text-[10px] md:text-sm font-medium py-2 px-4 rounded-lg cursor-pointer w-100" />
                </div>
              </div>
            </div> */}

            {filteredCandidates.map((candidate) => (
              <div key={candidate.id} className='flex flex-col gap-4 border border-[#DEE2E6] rounded-xl p-5 mt-6'>
                <div className=' flex flex-row justify-between items-center'>
                  <div className='flex flex-row gap-2'>
                    <img src={candidate.image} alt="candidate" className='w-12 h-12 rounded-full mr-4' />
                    <div>
                      <p className='text-[#212529] text-base font-medium'>{candidate.name}</p>
                      <p className='text-[#6B7280] text-xs font-medium'>{candidate.role}</p>

                    </div>
                  </div>
                  <div className='flex flex-row items-center gap-2'>
                    <CiStar size={16} className='text-[#F97316]' /> <p className='text-[#F97316] font-medium text-sm'> {candidate.rating}</p>
                  </div>
                </div>
                <div className='text-[#4B5563] font-regular text-sm'>
                  <p>{candidate.location}</p>
                  <p>{candidate.experience} experience</p>
                </div>
                <div className='flex flex-col md:flex-row gap-2 text-[#868E96] font-medium text-sm '>
                  {candidate.skills.map((skill, index) => (
                    <p key={index} className='bg-[#F0F2F4] px-3 py-1  rounded-sm'>{skill}</p>
                  ))}
                </div>
                <div>
                  <div className='flex flex-row gap-2 mt-2'>
                    <Button text="NRol Bank" className=" border border-[#DEE2E6] text-[#868E96] text-[10px] md:text-sm font-medium py-2 px-4 rounded-lg cursor-pointer w-100" />
                    <Button text="View Profile" className="bg-[#F3F4F6] text-[#374151] text-[10px] md:text-sm font-medium py-2 px-4 rounded-lg cursor-pointer w-100" />
                  </div>  
                </div>
              </div>
            )
            )} 
            
            
          </div> 
        </div>
      </div>
    </div>
  )
}

export default AllCandidates;