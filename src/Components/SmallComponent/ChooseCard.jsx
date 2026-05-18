import React from 'react';

const BenefitCard = ({ icon, title, description }) => {
    return (
        <div className="flex flex-col pb-3 px-3 items-center w-ful border-2 border-gray-200 bg-gray-50 rounded-lg">
            <div className='rounded-xl h-6 flex justify-center items-center   text-[#e05a33]  p-8 text-center'>{icon}</div>

            <h3 className="text-xl pb-2 font-semibold">
                {title}
            </h3>

            <p className="text-gray-600 text-base text-center">
                {description}
            </p>
        </div>
    );
};

export default BenefitCard;
