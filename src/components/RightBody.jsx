import React from 'react'

const RightBody = ({pressure,windspeed,humid}) => {
  return (
    <div className=' ml-50 flex flex-row gap-20'>
      <div className='flex flex-col justify-center items-center mt-20'>
        <h1 className='text-3xl font-bold text-white'>Humidity</h1>
        <span className='text-2xl font-semibold text-gray-300'>{humid}</span>
      </div >
      <div className='flex  flex-col justify-center items-center -mt-12'>
        <h1 className='text-4xl font-extrabold text-gray-500'>Pressure</h1>
        <span className='text-2xl font-semibold text-gray-300'>{pressure}</span>
      </div >
      <div className='flex flex-col justify-center items-center mt-20 -ml-5' >
        <h1 className='text-2xl font-bold text-white'>Wind speed</h1>
        <span className='text-2xl font-semibold text-gray-300'>{windspeed}</span>
      </div>
    </div>
  )
}

export default RightBody
