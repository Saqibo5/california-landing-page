import React from "react"

function HeroInput({ type = "text", placeholder }) {
    return (
        <input
            type={type}
            placeholder={placeholder}
            className='w-60 h-12 border border-gray-400 placeholder:text-gray-400 text-white text-lg pl-4 pr-10 bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent'
        />
    )
}

export default HeroInput
