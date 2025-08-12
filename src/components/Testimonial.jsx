import React from 'react'

function Testimonial() {
  return (
    <div className="flex flex-col items-center text-gray-800 px-4 py-8">
      <p className="text-blue-600 font-medium mb-2 text-center text-sm sm:text-base">
        3940+ Happy Landingfolio Users
      </p>
      <p className="text-2xl sm:text-4xl font-bold max-w-2xl text-center mb-10">
        Don't just take our words
      </p>

      <div className="flex flex-col lg:flex-row flex-wrap items-center justify-center gap-10 w-full">
        {/* Card 1 */}
        <div className="flex flex-col sm:flex-row items-start gap-4 w-full sm:w-auto max-w-md">
          <img
            className="w-full sm:w-48 h-48 sm:h-60 object-cover rounded-lg md:w-30 md:h-30"
            src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=400"
            alt="userImage1"
          />
          <div className="flex flex-col justify-between flex-1">
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    width="16"
                    height="15"
                    viewBox="0 0 16 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.524.464a.5.5 0 0 1 .952 0l1.432 4.41a.5.5 0 0 0 .476.345h4.637a.5.5 0 0 1 .294.904L11.563 8.85a.5.5 0 0 0-.181.559l1.433 4.41a.5.5 0 0 1-.77.559L8.294 11.65a.5.5 0 0 0-.588 0l-3.751 2.726a.5.5 0 0 1-.77-.56l1.433-4.41a.5.5 0 0 0-.181-.558L.685 6.123A.5.5 0 0 1 .98 5.22h4.637a.5.5 0 0 0 .476-.346z"
                      fill="#FF532E"
                    />
                  </svg>
                ))}
              </div>
              <p className="mt-4 text-gray-500 text-sm sm:text-base">
                "I loved how I could filter exactly what I wanted – balcony, parking, and even pet-friendly options!"
              </p>
            </div>
            <p className="mt-4 text-base sm:text-lg font-medium text-md">Donald Jackman</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="flex flex-col sm:flex-row items-start gap-4 w-full sm:w-auto max-w-md">
          <img
            className="w-full sm:w-48 h-48 sm:h-60 object-cover rounded-lg md:w-30 md:h-30"
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=400"
            alt="userImage2"
          />
          <div className="flex flex-col justify-between flex-1">
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    width="16"
                    height="15"
                    viewBox="0 0 16 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M7.524.464a.5.5 0 0 1 .952 0l1.432 4.41a.5.5 0 0 0 .476.345h4.637a.5.5 0 0 1 .294.904L11.563 8.85a.5.5 0 0 0-.181.559l1.433 4.41a.5.5 0 0 1-.77.559L8.294 11.65a.5.5 0 0 0-.588 0l-3.751 2.726a.5.5 0 0 1-.77-.56l1.433-4.41a.5.5 0 0 0-.181-.558L.685 6.123A.5.5 0 0 1 .98 5.22h4.637a.5.5 0 0 0 .476-.346z"
                      fill="#FF532E"
                    />
                  </svg>
                ))}
              </div>
              <p className="mt-4 text-gray-500 text-sm sm:text-base">
                "Stayo made finding my dream apartment so easy! I booked within hours and moved in within a week."
              </p>
            </div>
            <p className="mt-4 text-base sm:text-lg font-medium">James Washington</p>
          </div>
        </div>
      </div>
    </div>

  )
}

export default Testimonial
