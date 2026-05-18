import React from 'react'

const FooterSection = () => {
    return (
        <footer className='w-full bg-[#0f1d2c] text-white'>
            {/* CTA Section */}
            <div className='px-8 py-20 border-b border-gray-700'>
                <div className='max-w-4xl mx-auto flex flex-col items-center gap-6 text-center'>
                    <h2 className='text-5xl font-bold tracking-tight'>Get Started Today</h2>
                    <p className='text-gray-300 text-lg max-w-2xl leading-relaxed'>
                        Join 100+ California locations that enjoy free, fully managed vending machine service. No cost, no contracts, no hassle.
                    </p>
                    <button className='bg-orange-600 text-white font-semibold px-8 py-3 rounded-md hover:bg-orange-700 transition-colors'>
                        Get Your Free Quote
                    </button>
                </div>
            </div>

            {/* Footer Grid */}
            <div className='px-8 py-16'>
                <div className='max-w-6xl mx-auto'>
                    <div className='grid grid-cols-1 md:grid-cols-4 gap-10 mb-12'>
                        {/* Brand */}
                        <div className='col-span-1'>
                            <h3 className='text-xl font-bold mb-4'>California Vending</h3>
                            <p className='text-gray-400 text-sm leading-relaxed'>
                                Free vending machine placement for California businesses. We match locations with top-rated vending operators.
                            </p>
                        </div>

                        {/* Services */}
                        <div>
                            <h4 className='text-lg font-semibold mb-4'>Services</h4>
                            <ul className='space-y-2'>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>Snack Vending</a></li>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>Beverage Vending</a></li>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>Micro-Markets</a></li>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>Coffee Vending</a></li>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>Healthy Vending</a></li>
                            </ul>
                        </div>

                        {/* Locations */}
                        <div>
                            <h4 className='text-lg font-semibold mb-4'>Cities</h4>
                            <ul className='space-y-2'>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>Los Angeles</a></li>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>San Francisco</a></li>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>San Diego</a></li>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>Sacramento</a></li>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>San Jose</a></li>
                            </ul>
                        </div>

                        {/* Company */}
                        <div>
                            <h4 className='text-lg font-semibold mb-4'>Company</h4>
                            <ul className='space-y-2'>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>About Us</a></li>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>Companies We Serve</a></li>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>Contact</a></li>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>Privacy Policy</a></li>
                                <li><a href='#' className='text-gray-400 hover:text-white transition-colors'>Terms of Service</a></li>
                            </ul>
                        </div>
                    </div>

                    {/* Divider */}
                    <div className='border-t border-gray-700 pt-8'>
                        <p className='text-center text-gray-500 text-sm'>
                            © 2026 California Vending. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default FooterSection
