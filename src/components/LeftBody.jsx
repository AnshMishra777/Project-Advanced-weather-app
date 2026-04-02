import React from 'react'

const LeftBody = ({ city, temp, icon, condition }) => {

  const date = new Date().toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'short',
  })

  return (
    <div className='flex flex-row gap-10 text-white ml-10 mt-10'>
      <div className='flex flex-col justify-between items-center mt-20'>
        
      <h1 className="text-3xl font-bold ">{city}</h1>
        
      {/* TODAY + DATE */}
       <div className="flex flex-row gap-2 ">
        <h2 className="text-m font-semibold text-gray-300">Today</h2>
        <span className="text-gray-300 text-m font-semibold">
          {date}
        </span>
        </div>
      </div>
      <div className='flex flex-col justify-center items-center'>
        <h1 className="text-4xl -mt-5 font-extrabold text-gray-400">
          Current Weather
        </h1>
        <h2 className='mt-10 font-bold text-2xl'>
          {temp}°C
        </h2>
        <h1 className='font-semibold text-xl text-gray-300'>
          {condition}
        </h1>
      </div>

      <img src={icon} alt="weather" className="w-30 h-30 ml-10 mt-10" />
      
    </div>
  )
}

export default LeftBody
