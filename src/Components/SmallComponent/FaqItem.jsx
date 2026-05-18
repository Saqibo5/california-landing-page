import React, { useState } from 'react'

const FaqItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className='w-full border-b border-gray-300 py-2'>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className='w-full flex items-center justify-between py-3 px-4 hover:bg-gray-50 rounded-lg transition-colors'
            >
                <h3 className='text-lg font-semibold text-gray-800 text-left'>{question}</h3>
                <svg
                    className={`w-6 h-6 text-red-600 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''
                        }`}
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
            </button>

            {isOpen && (
                <div className='px-4 py-3 bg-gray-50 rounded-lg'>
                    <p className='text-gray-700 leading-relaxed'>{answer}</p>
                </div>
            )}
        </div>
    )
}

export default FaqItem
