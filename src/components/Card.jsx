import React from 'react'
import Button from './Button'

const Card = ({heading,subtext1,subtext2,text,text1,subtext3,subtext4,subtext5,subtext6,text2,text4,text3,text5}) => {
  return (
    <div className='border border-[#DEE2E6] bg-white rounded-lg p-4 md:p-6 '>
        <p className='text-[#212529] text-base font-medium'>{heading}</p>
        <div className='mt-3 flex flex-col gap-4'>
          <div className='bg-[#FAF9FC] p-4 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center'>
                <div className='flex flex-col gap-2'>
                    <p className='text-[#495057] text-sm font-medium'>{subtext1}</p>
                    <p className='text-[#6B7280] text-xs font-medium'>{subtext2}</p> 
                </div>
                <div className='flex flex-row gap-2 mt-3 md:mt-0'>
                    <Button 
                      className=" text-xs font-medium py-2 px-4 rounded-lg cursor-pointer bg-[#A1EEB6] text-[#008A63]  "
                      text={text}/>
                    <Button className="text-sm font-medium py-2 px-4 rounded-lg cursor-pointer text-white bg-[linear-gradient(90deg,#3F8F5B_0%,#1B7E48_45%,#155F38_100%)] " text={text1}/>
                </div>
          </div>
             <div className='bg-[#FAF9FC] p-4 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center'>
                <div className='flex flex-col gap-2'>
                    <p className='text-[#495057] text-sm font-medium'>{subtext3}</p>
                    <p className='text-[#6B7280] text-xs font-medium'>{subtext4}</p>
                </div>
                <div className='flex flex-row gap-2 mt-3 md:mt-0'>
                    <Button 
                      className=" text-xs font-medium py-2 px-4 rounded-lg cursor-pointer bg-[#A1EEB6] text-[#008A63]  "
                      text={text2}/>
                    <Button className="text-sm font-medium py-2 px-4 rounded-lg cursor-pointer text-white bg-[linear-gradient(90deg,#3F8F5B_0%,#1B7E48_45%,#155F38_100%)] " text={text3}/>
                </div>
          </div>
             <div className='bg-[#FAF9FC] p-4 rounded-lg flex flex-col md:flex-row justify-between items-start md:items-center'>
                <div className='flex flex-col gap-2'>
                    <p className='text-[#495057] text-sm font-medium'>{subtext5}</p>
                    <p className='text-[#6B7280] text-xs font-medium'>{subtext6}</p>
                </div>
                <div className='flex flex-row gap-2 mt-3 md:mt-0'>
                    <Button 
                      className=" text-xs font-medium py-2 px-4 rounded-lg cursor-pointer bg-[#A1EEB6] text-[#008A63]  "
                      text={text4}/>
                    <Button className="text-sm font-medium py-2 px-4 rounded-lg cursor-pointer text-white bg-[linear-gradient(90deg,#3F8F5B_0%,#1B7E48_45%,#155F38_100%)] " text={text5}/>
                </div>
          </div>
        </div>
    </div>
  )
}

export default Card