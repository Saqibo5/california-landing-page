import React from 'react';
import BenefitCard from './SmallComponent/ChooseCard';



const Cardsection = () => {
    return (
        <div className='w-full min-h-screen bg-gray-100 font-sans flex flex-col gap-10 items-center'>
            <div className='flex flex-col items-center gap-5 pt-30 px-20'>
                <h4 className='text-red-600 font-bold'>Why Choose Us</h4>
                <h2 className='text-5xl font-bold tracking-tight'><b className='text-red-600'>Property Managers </b>Love Working With Us</h2>
                <p className='px-60 text-center'>Our California vending service takes the hassle out of vending. No cost, no effort, no compromise.</p>
            </div>

            {/* cards  */}
            <div className='flex flex-col gap-3'>
                <div className='flex  gap-6 px-20'>
                    <BenefitCard
                        icon={
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-dollar-sign h-5 w-5 text-brand" aria-hidden="true"><line x1="12" x2="12" y1="2" y2="22"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                        }
                        title={"100% Free for Your Location"}
                        description={"No installation fees, no monthly costs, no contracts. Vending operators cover all expenses because they earn from product sales."}
                    />
                    <BenefitCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-wrench h-5 w-5 text-brand" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"></path></svg>}
                        title={"Fully Managed Service"}
                        description={"Your vending operator handles restocking, maintenance, cleaning, and repairs. You never have to think about it."}
                    />
                    <BenefitCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smile h-5 w-5 text-brand" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" x2="9.01" y1="9" y2="9"></line><line x1="15" x2="15.01" y1="9" y2="9"></line></svg>}
                        title={"Happier People on Site"}
                        description={"Employees, residents, guests, and visitors get convenient access to snacks, drinks, and fresh food — 24/7."}
                    />
                </div>

                <div className='flex gap-6 px-20'>
                    <BenefitCard
                        icon={
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-dollar-sign h-5 w-5 text-brand" aria-hidden="true"><line x1="12" x2="12" y1="2" y2="22"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                        }
                        title={"100% Free for Your Location"}
                        description={"No installation fees, no monthly costs, no contracts. Vending operators cover all expenses because they earn from product sales."}
                    />
                    <BenefitCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wrench h-5 w-5 text-brand" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z"></path></svg>}
                        title={"Fully Managed Service"}
                        description={"Your vending operator handles restocking, maintenance, cleaning, and repairs. You never have to think about it."}
                    />
                    <BenefitCard
                        icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-smile h-5 w-5 text-brand" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" x2="9.01" y1="9" y2="9"></line><line x1="15" x2="15.01" y1="9" y2="9"></line></svg>}
                        title={"Happier People on Site"}
                        description={"Employees, residents, guests, and visitors get convenient access to snacks, drinks, and fresh food — 24/7."}
                    />
                </div>
            </div>
        </div>
    )
}

export default Cardsection
