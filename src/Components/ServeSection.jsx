import React from 'react';
import bgImage from "../public/apartments.webp";
import ServiceCard from './SmallComponent/ServeIcons';

const ServeSection = () => {
    return (
        <div className='w-full min-h-screen bg-gray-100 font-sans flex flex-col gap-10 items-center'>
            <div className='flex flex-col items-center gap-5 pt-30 px-20'>
                <h4 className='text-red-600 font-bold'>Who We Serve</h4>
                <h2 className='text-5xl font-bold tracking-tight'>California Vending Machine Service for Any Business</h2>
                <p className='px-60 text-center'>From corporate offices to apartment complexes, our vending company matches your location with the right operator near you.</p>
            </div>

            {/* image  */}
            <div className="mt-2">
                <div className="mx-auto min-w-4xl overflow-hidden rounded-xl">
                    <img
                        src={bgImage}
                        alt="Vending machines in a residential apartment lobby"
                        className="w-full h-75 object-cover transition-opacity duration-300"
                    />
                </div>
            </div>

            {/* buttons  */}
            <div className='flex flex-col w-full gap-3'>
                <div className='flex flex-row justify-between gap-7 min-w-full px-15'>
                    <ServiceCard
                        icon={
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-[#1E293B]">
                                <path d="M3 21V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14H3z" />
                                <path d="M8 7v4" />
                                <path d="M16 7v4" />
                                <path d="M8 17h8" />
                            </svg>
                        }
                        title={"Office"}
                    />
                    <ServiceCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-warehouse h-8 w-8 text-[#1E293B]" aria-hidden="true"><path d="M18 21V10a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1v11"></path><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 1.132-1.803l7.95-3.974a2 2 0 0 1 1.837 0l7.948 3.974A2 2 0 0 1 22 8z"></path><path d="M6 13h12"></path><path d="M6 17h12"></path></svg>}
                        title={"Warehouses"}
                    />

                    <ServiceCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-house h-8 w-8 text-[#1E293B]" aria-hidden="true"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"></path><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path></svg>}
                        title={"Apartments"}
                    />

                    <ServiceCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-hotel h-8 w-8 text-[#1E293B]" aria-hidden="true"><path d="M10 22v-6.57"></path><path d="M12 11h.01"></path><path d="M12 7h.01"></path><path d="M14 15.43V22"></path><path d="M15 16a5 5 0 0 0-6 0"></path><path d="M16 11h.01"></path><path d="M16 7h.01"></path><path d="M8 11h.01"></path><path d="M8 7h.01"></path><rect x="4" y="2" width="16" height="20" rx="2"></rect></svg>}
                        title={"Hotels"}
                    />

                </div>
                {/* row two  */}
                <div className='flex flex-row justify-between gap-7 min-w-full px-15'>
                    <ServiceCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-dumbbell h-8 w-8 text-[#1E293B]" aria-hidden="true"><path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"></path><path d="m2.5 21.5 1.4-1.4"></path><path d="m20.1 3.9 1.4-1.4"></path><path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"></path><path d="m9.6 14.4 4.8-4.8"></path></svg>}
                        title={"Gyms"}

                    />
                    <ServiceCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-heart-pulse h-8 w-8 text-[#1E293B]" aria-hidden="true"><path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5"></path><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"></path></svg>}
                        title={"Hospitals"}
                    />

                    <ServiceCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-graduation-cap h-8 w-8 text-[#1E293B]" aria-hidden="true"><path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"></path><path d="M22 10v6"></path><path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5"></path></svg>}
                        title={"Schools"}
                    />

                    <ServiceCard
                        icon={<span className="text-4xl font-bold">+</span>}
                        title="Other"
                    />

                </div>
            </div>
        </div>
    )
}

export default ServeSection
