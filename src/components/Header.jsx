import React, { useEffect, useState } from 'react'

const Header = ({ city, setCity, changetemp }) => {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="w-full p-2.5">
      <div className="flex justify-between items-center w-full">
        <h1 className="ml-5 leading-tight">
          <span className="block text-3xl font-extrabold text-white">
            The Weather
          </span>
          <span className="block text-3xl font-extrabold text-sky-300">
            Forecasting
          </span>
        </h1>
        {/* REAL-TIME DATE & TIME */}
          <span className="block text-m font-bold text-gray-300 mt-1">
            {time.toLocaleDateString()} • {time.toLocaleTimeString()}
          </span>

        <img
          className="h-16 w-16 rounded-full mr-5"
          src="https://cdn.jim-nielsen.com/ios/512/weather-2019-02-07.png"
          alt="weather icon"
        />
      </div>

      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && changetemp()}
        className="h-10 mt-5 w-350 ml-10 rounded-2xl bg-white px-4 transition-all duration-200 focus:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-sky-300/50"
      />
    </div>
  )
}

export default Header
