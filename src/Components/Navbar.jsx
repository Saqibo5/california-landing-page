import React from 'react'

const Navbar = () => {
    return (
        <div className='bg-white w-full flex items-center justify-between px-15 py-3 sticky top-1 z-10'>
            <div className='font-medium'>
                <svg viewBox="0 0 310 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-12 w-auto" aria-label="California Vending Company"><rect x="2" y="6" width="22" height="32" rx="3" fill="#6B7280"></rect><rect x="5" y="9" width="16" height="18" rx="2" fill="#D1D5DB"></rect><rect x="7" y="12" width="12" height="3" rx="0.5" fill="#6B7280"></rect><rect x="7" y="17" width="12" height="3" rx="0.5" fill="#6B7280"></rect><rect x="7" y="22" width="12" height="3" rx="0.5" fill="#6B7280"></rect><rect x="8" y="30" width="10" height="5" rx="1.5" fill="#9CA3AF"></rect><circle cx="42" cy="18" r="10" fill="#F9BC1D"></circle><line x1="42" y1="4" x2="42" y2="7" stroke="#F9BC1D" strokeWidth="2.5" strokeLinecap="round"></line><line x1="35" y1="7" x2="37" y2="10" stroke="#F9BC1D" strokeWidth="2.5" strokeLinecap="round"></line><line x1="49" y1="7" x2="47" y2="10" stroke="#F9BC1D" strokeWidth="2.5" strokeLinecap="round"></line><path d="M24 28 Q32 22 40 28 Q48 34 56 28 Q64 22 72 28" stroke="#3B82F6" strokeWidth="3.5" strokeLinecap="round" fill="none"></path><path d="M28 34 Q36 28 44 34 Q52 40 60 34 Q68 28 76 34" stroke="#60A5FA" strokeWidth="2.5" strokeLinecap="round" fill="none"></path><text x="82" y="22" fontFamily="'General Sans', system-ui, sans-serif" fontWeight="600" fontSize="15" letterSpacing="0.08em" fill="#1E293B">CALIFORNIA VENDING</text><text x="82" y="36" fontFamily="'General Sans', system-ui, sans-serif" fontWeight="400" fontSize="10" letterSpacing="0.18em" fill="#64748B">COMPANY</text></svg>
            </div>
            <ul className='flex gap-8 text-lg font-medium '>
                <li className='hover:text-gray-700 cursor-pointer'>Home</li>
                <li className='hover:text-gray-700 cursor-pointer'>Services</li>
                <li className='hover:text-gray-700 cursor-pointer'>Location</li>
                <li className='hover:text-gray-700 cursor-pointer'>About</li>
                <li className='hover:text-gray-700 cursor-pointer'>Contact</li>
            </ul>
            <button className='bg-orange-500 text-white px-4 py-2 rounded-md hover:bg-orange-600 cursor-pointer'>Get Free Vending</button>
        </div>
    )
}

export default Navbar
