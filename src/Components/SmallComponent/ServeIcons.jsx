import React from 'react'

const ServeIcon = ({ icon, title }) => {
    return (
        <button className='flex  flex-col items-center gap-3 cursor-pointer w-full rounded-xl border-2 border-gray-200 bg-gray-50 p-4 text-center hover:border-[#e05a33] hover:bg-[#f0e5e2]'>
            <div>{icon}</div>
            <span>{title}</span>
        </button>
    )
}

export default ServeIcon
