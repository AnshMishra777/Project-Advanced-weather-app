import React, { useState } from 'react'
import axios from 'axios'
import Header from './components/Header'
import LeftBody from './components/LeftBody'
import RightBody from './components/RightBody'

const App = () => {
  const [city, setCity] = useState("")
  const [userdata, setuserdata] = useState(null)
  const [searched, setSearched] = useState(false)

  const changetemp = async () => {
    console.log("Async is called ")
    if (!city) return alert("Please enter a city name")
    setSearched(true)

    try {
      const response = await axios.get(
        "https://api.weatherapi.com/v1/current.json",
        {
          params: {
            key: "d242ea77f2ef4040b1043344262201",
            q: city,
          },
        }
      )
      console.log("data is preserved");
      console.log(response.data);
      setuserdata(response.data)
    } catch (error) {
      alert("City not found or API error")
      setuserdata(null)
    }
  }

  return (
    <div className="relative h-screen bg-linear-to-r from-[#071A52] to-[#0C2D7A] overflow-hidden flex justify-center items-center">

      {/* Stars layer */} <div
       className="absolute inset-0 pointer-events-none 
       bg-[url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZAXVVlwjZAzUVrHoHC1xLSHVUJLUscgxd8Q&s')] 
       bg-repeat opacity-10" >
       </div>
      <div className="mt-20 ml-5 mr-5 mb-20 h-175 w-400 rounded-4xl border border-amber-50">
        <Header
          city={city}
          setCity={setCity}
          changetemp={changetemp} 
        />
       <div className='flex flex-row'>
  {userdata && (
    <>
      <LeftBody
        city={userdata.location.name}
        temp={userdata.current.temp_c}
        icon={userdata.current.condition.icon}
        condition={userdata.current.condition.text}
      />

      <RightBody
        pressure={userdata.current.pressure_in}
        windspeed={userdata.current.wind_kph}
        humid={userdata.current.humidity}
      />
    </>
  )}
</div>

      </div>
    </div>
  )
}

export default App

