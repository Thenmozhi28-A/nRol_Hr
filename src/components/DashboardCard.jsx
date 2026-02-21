import React from 'react'

const DashboardCard = ({icon,text,number,subtext,color,bgcolor}) => {
  return (
    <div className='border border-[#DEE2E6] bg-white rounded-lg p-6 '>
        <div className=' flex flex-col item-start gap-2'>
            <div className={`${bgcolor} rounded-lg p-2 w-10 font-thin ${color}`} >{icon}</div>
            <div className='text-[#6B7280] text-sm font-medium mt-2'>{text}</div>
            <div className='text-[#212529] text-lg font-bold'>{number}</div>
            <div className='text-[#6B7280] text-[10px] font-medium'>{subtext}</div>
        </div>
    </div>
  )
}

export default DashboardCard