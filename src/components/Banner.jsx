import React from 'react';

function Banner() {
    return (
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-6 px-4 md:px-10 py-10 max-w-6xl mx-4 md:mx-auto rounded-2xl overflow-hidden mt-23">

            {/* Text Section */}
            <div className="text-gray-900 text-center md:text-left w-full md:w-1/2">
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold">Do You Own an Apartment or Flat?</h2>
                <p className="mt-3 text-sm sm:text-base">Earn effortless income by listing it on Stayo.</p>
                <p className="mt-2 text-sm sm:text-base max-w-lg mx-auto md:mx-0">
                    We handle guest verification, secure payments, and booking management – so you can rent out your property and relax, stress-free.
                </p>

                <button className="mt-5 px-6 py-3 bg-red-900 text-white rounded-lg text-sm font-medium hover:bg-red-950 transition-all">
                    Become a Host
                </button>
            </div>

            {/* Image Section */}
            <div className="w-full md:w-1/2 flex justify-center">
                <img
                    src='https://www.phillyaptrentals.com/wp-content/uploads/2020/12/apartment-building-what-makes-good-apartment-building-scaled.jpg'
                    alt="car"
                    className="w-full max-w-[650px] h-auto object-contain rounded-2xl"
                />
            </div>

        </div>
    );
}

export default Banner;
