import React from 'react';

const HowItWorksCard = ({ icon, title, description }) => {
  return (
    <div className="flex flex-col gap-2 pb-7 items-center w-full p-5 border-2 border-gray-200 bg-gray-50 rounded-lg">
      <div className='rounded-xl h-6 flex justify-center items-center   text-[#e05a33]  p-8 text-center'>{icon}</div>

      <h3 className="text-3xl font-semibold">
        {title}
      </h3>

      <p className="text-gray-600 text-base text-center">
        {description}
      </p>
    </div>
  );
};

export default HowItWorksCard;
