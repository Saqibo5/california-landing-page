import react from 'react';
import HowItWorksCard from './SmallComponent/HowWorkCard';



const Cardsection = () => {
    return (
        <div className='w-full h-screen bg-gray-100 font-sans flex flex-col gap-15 items-center'>
            <div className='flex flex-col items-center gap-5 pt-30 px-20'>
                <h4 className='text-red-600 font-bold'>How It Works</h4>
                <h2 className='text-5xl font-bold tracking-tight'>How Our Vending Machine Service Works</h2>
                <p className='px-60 text-center'>Getting a vending machine in California has never been easier. No complicated contracts, no costs, no hassle — just full-service vending.</p>
            </div>
            <div className='flex gap-10 px-20'>
                <HowItWorksCard
                    icon={
                        <svg   xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clipboard-list h-6 w-6 text-brand" aria-hidden="true"><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><path d="M12 11h4"></path><path d="M12 16h4"></path><path d="M8 11h.01"></path><path d="M8 16h.01"></path></svg>
                    }
                    title={"1. Request"}
                    description={"Tell us about your location — type, size, and what your people want. It takes less than 2 minutes."}
                />
                <HowItWorksCard
                    icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-handshake h-6 w-6 text-brand" aria-hidden="true"><path d="m11 17 2 2a1 1 0 1 0 3-3"></path><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"></path><path d="m21 3 1 11h-2"></path><path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"></path><path d="M3 4h8"></path></svg>}
                    title={"2. Match"}
                    description={"We connect you with a vetted vending operator who specializes in your type of location and serves your area."}
                />
                <HowItWorksCard
                    icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package h-6 w-6 text-brand" aria-hidden="true"><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"></path><path d="M12 22V12"></path><polyline points="3.29 7 12 12 20.71 7"></polyline><path d="m7.5 4.27 9 5.15"></path></svg>}
                    title={"3. Install"}
                    description={"Your matched operator handles everything — delivery, setup, stocking, and ongoing maintenance. All free."}
                />
            </div>
        </div>
    )
}

export default Cardsection
