import React from 'react'
import HeroInput from './SmallComponent/HeroInput'



const HeroSection = () => {
    return (
        <div className='w-full h-screen bg-[#0f1d2c] flex flex-col gap-2 text-white px-20 py-30'>
            <p className='text-red-500 text-sm'>California Vending Machine Company & Service</p>
            <div className='flex gap-8 font-sans'>
                {/* box one  */}
                <div className='flex flex-col gap-6 border-black'>
                    <h1 className='text-[64px] font-bold leading-[1.1]'>Free Vending Machines for Your Business</h1>
                    <p className='text-gray-400 text-[20px] leading-[1.9]'>California Vending connects your business with top-rated vending machine operators near you. Free installation, free stocking, free maintenance — our full-service vending solution costs you nothing.</p>
                </div>

                {/* //second input box */}


                <div className='flex flex-col p-8 rounded-lg gap-6 border border-slate-700 bg-[#162A3A] w-full '>
                    <h3 className='text-xl'>Get a Free Vending Machine</h3>

                    <p className='text-base text-gray-500'>
                        Tell us about your business and we'll match you with a local operator.
                    </p>

                    <div className='flex flex-col gap-4 w-full'>
                        <div className='flex gap-3'>
                            <HeroInput type='text' placeholder='Full Name' />
                            <HeroInput type='email' placeholder='Email Address' />
                        </div>
                        <div className='flex gap-3'>
                            <HeroInput type='tel' placeholder='Phone Number' />

                            <select className='w-full h-12 border border-gray-400 text-white text-lg px-4 
            bg-gray-700 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500'>
                                <option>Under 50 people</option>
                                <option>50-100 people</option>
                                <option>100-200 people</option>
                                <option>200-300 people</option>
                                <option>300-400 people</option>
                                <option>400+ people</option>
                            </select>
                        </div>


                        <button className='w-full h-12 bg-orange-600 text-white text-lg font-bold rounded-md 
            hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500'>
                            Get My Free Vending Machine
                        </button>

                        <p className='text-gray-500 px-15 text-center leading-tight font-sm'>By clicking “Get My Free Vending Machine” you agree to our <a href="" className='cursor-pointer underline'>Terms of Service</a> and <a href="" className='cursor-pointer underline'>Policy Privacy</a>.</p>
                    </div>
                </div>
            </div>
            <div className='flex '>
                <p className="pr-6 border-r border-indigo-100">
                    100+ locations served
                </p>
                <p className="pl-6">
                    10+ cities across California
                </p>
            </div>



        </div>
    )
}

export default HeroSection
