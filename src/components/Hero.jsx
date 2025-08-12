import React, { useState } from 'react'
import { assets, cityList } from '../assets/assets'

function Hero() {
    const [location, setlocation] = useState('')

    return (
        <div className="px-4 sm:px-6 lg:px-8 py-6 flex flex-col items-center gap-5 text-center bg-red-50 border-b border-borderColor">

            {/* Search Form */}
            <form className="flex flex-col md:flex-row gap-4 md:gap-6 mt-6 items-start md:items-center justify-between p-4 rounded-lg md:rounded-full w-full max-w-md sm:max-w-xl md:max-w-4xl bg-white shadow-[0px_8px_20px_rgba(0,0,0,0.1)]">

                {/* Fields */}
                <div className="flex flex-col sm:flex-row flex-wrap gap-4 w-full md:w-auto md:gap-8">
                    {/* Location */}
                    <div className="flex flex-col items-start gap-1 w-full sm:w-auto">
                        <select
                            required
                            value={location}
                            onChange={(e) => setlocation(e.target.value)}
                            className="w-full sm:w-40  rounded-md px-2 py-1 text-sm"
                        >
                            <option value="">Location</option>
                            {cityList.map((city) => (
                                <option key={city} value={city}>{city}</option>
                            ))}
                        </select>
                        <p className="px-1 text-xs sm:text-sm text-gray-500">
                            {location ? location : 'Please Select the location'}
                        </p>
                    </div>

                    {/* Check-in */}
                    <div className="flex flex-col items-start gap-1 w-full sm:w-auto">
                        <label htmlFor="Check-in-Date" className="text-xs sm:text-sm font-medium">Check-in-Date</label>
                        <input
                            type="date"
                            id="Check-in-Date"
                            min={new Date().toISOString().split('T')[0]}
                            className="text-sm text-gray-500  rounded-md px-2 py-1 w-full sm:w-40"
                            required
                        />
                    </div>

                    {/* Check-out */}
                    <div className="flex flex-col items-start gap-1 w-full sm:w-auto">
                        <label htmlFor="Check-out-Date" className="text-xs sm:text-sm font-medium">Check-out-Date</label>
                        <input
                            type="date"
                            id="Check-out-Date"
                            className="text-sm text-gray-500  rounded-md px-2 py-1 w-full sm:w-40"
                            required
                        />
                    </div>
                </div>

                {/* Search Button */}
                <button className="flex items-center justify-center gap-1 px-5 py-3 w-full sm:w-auto bg-primary hover:bg-primary-dull text-white rounded-full cursor-pointer transition duration-200">
                    <img
                        src={assets.search_icon}
                        alt=""
                        className="brightness-300 w-5 h-5"
                    />
                    <span className="block md:hidden">Search</span>
                </button>


            </form>

            {/* Caption */}
            <h2 className="text-lg sm:text-xl md:text-2xl text-gray-800 font-semibold leading-tight">
                Stay Your Way with{" "}
                <span className="font-semibold text-lg sm:text-xl text-black italic">
                    Sta<span className="text-xl sm:text-2xl text-red-800 italic">yo</span>
                </span>.
            </h2>
        </div>
    )
}

export default Hero
