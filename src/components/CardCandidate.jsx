import React from 'react'

const CardCandidate = ({icon,bgcolor,text,subtext,textColor}) => {
  return (
    <div className='border border-[#DEE2E6] rounded-xl bg-white p-5'>
        <div className='flex flex-row gap-3 items-center'>
            <div className={`p-4 ${bgcolor} rounded-xl ${textColor}`}>{icon}</div>
            <div className='flex flex-col gap-2'>
                <p className='text-[#6B7280] text-sm font-medium'>{text}</p>
                <p className='text-[#212529] text-xl font-semibold'>{subtext}</p>
            </div>
        </div>
    </div>
  )
}

export default CardCandidate