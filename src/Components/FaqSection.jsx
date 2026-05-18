import react from 'react';
import FaqItem from './SmallComponent/FaqItem';

const FaqSection = () => {
    const faqData = [
        {
            question: "Is your California vending machine service really free?",
            answer: "Yes, 100% free. The vending operator covers all costs — the machine, installation, stocking, and maintenance. They earn revenue from product sales, so our vending service costs your location nothing."
        },
        {
            question: "How long does it take to get a vending machine installed?",
            answer: "Most installations happen within 5-10 business days after you are matched with an operator. Our California vending company works quickly to find the right fit for your location."
        },
        {
            question: "What types of vending machines does your company offer?",
            answer: "We offer snack machines, beverage machines, combo machines, micro-markets, coffee machines, and healthy vending options. Your matched operator will recommend the best vending machine service for your location."
        },
        {
            question: "Do I get to choose what products are in the machine?",
            answer: "Absolutely. You can work with your vending operator to customize the product selection based on what your employees, residents, or guests prefer."
        },
        {
            question: "What if the vending machine breaks down or needs restocking?",
            answer: "Your vending operator handles all maintenance and restocking as part of the full-service package. Most operators offer same-day or next-day service for any issues."
        },
        {
            question: "Where does your vending machine service operate in California?",
            answer: "Our California vending service currently covers Los Angeles, San Francisco, San Diego, Sacramento, San Jose, Fresno, Oakland, Long Beach, Bakersfield, Anaheim — with more cities coming soon. Contact us to check if we have a vending machine company near you."
        }
    ];

    return (
        <div className='w-full min-h-screen bg-gray-100 font-sans flex flex-col gap-10 items-center py-20'>
            <div className='flex flex-col items-center gap-5'>
                <h4 className='text-red-600 font-bold text-lg'>FAQ</h4>
                <h2 className='text-5xl font-bold tracking-tight'>Frequently Asked Questions</h2>
                <p className='text-gray-600 text-center max-w-2xl'>Find answers to common questions about our California vending machine service</p>
            </div>

            <div className='w-full max-w-3xl px-8'>
                {faqData.map((item, index) => (
                    <FaqItem
                        key={index}
                        question={item.question}
                        answer={item.answer}
                    />
                ))}
            </div>
        </div>
    )
}

export default FaqSection
