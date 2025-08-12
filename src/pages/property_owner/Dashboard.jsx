import React, { useEffect, useState } from "react";
import { assets, dummyDashboardData } from "../../assets/assets";

function Dashboard() {
  const currency = import.meta.env.VITE_CURRENCY || "₹";

  const [data, setData] = useState({
    totalProperties: 0,
    totalBookings: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    cancelledBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0
  });

  const dashboardCards = [
    { title: "Total Properties", value: data.totalProperties, icon: assets.house_icon },
    { title: "Total Bookings", value: data.totalBookings, icon: assets.listIconColored },
    { title: "Pending", value: data.pendingBookings, icon: assets.filter_icon },
    { title: "Confirmed", value: data.confirmedBookings, icon: assets.check_icon },
    { title: "Cancelled", value: data.cancelledBookings, icon: assets.delete_icon },
  ];

  useEffect(() => {
    setData(dummyDashboardData);
  }, []);

  return (
    <div className="px-4 pt-10 md:px-10 flex-1">

      <h1 className='font-medium text-3xl'>Owner Dashboard</h1>
      <p className='text-sm md:text-base text-gray-500/90 mt-2'>Track your properties, bookings, revenue, and recent activity</p>

      {/* Dashboard Summary Cards */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 my-8">
        {dashboardCards.map((card, index) => (
          <div
            key={index}
            className="flex gap-2 items-center justify-between p-4 rounded-lg border border-red-300 bg-white shadow hover:shadow-lg transition-all duration-300"
          >
            <div>
              <h1 className="text-xs text-gray-500">{card.title}</h1>
              <p className="text-lg font-bold text-red-600">{card.value}</p>
            </div>
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-red-100">
              <img src={card.icon} alt="" className="h-5 w-5" />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Bookings + Monthly Revenue */}
      <div className="flex flex-wrap items-start gap-6 mb-8 w-full">
        {/* Recent bookings */}
        <div className="p-4 md:p-6 border border-red-300 rounded-lg max-w-lg w-full bg-white shadow-sm">
          <h1 className="text-lg font-semibold text-red-700">Recent Bookings</h1>
          <p className="text-gray-500">Latest customer bookings</p>
          {data.recentBookings.map((booking, index) => (
            <div
              key={index}
              className="mt-4 flex items-center justify-between border-b border-gray-200 pb-2"
            >
              <div className="flex items-center gap-3">
                <div className="hidden md:flex items-center justify-center w-12 h-12 rounded-full bg-red-100">
                  <img src={assets.listIconColored} alt="" className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-medium">{booking.propertyTitle}</p>
                  <p className="text-sm text-gray-500">
                    {booking.createdAt.split("T")[0]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 font-medium">
                <p className="text-sm text-gray-500">
                  {currency}
                  {booking.price}
                </p>
                <p
                  className={`px-3 py-0.5 rounded-full text-sm border ${booking.status === "Confirmed"
                      ? "bg-green-100 text-green-700 border-green-300"
                      : booking.status === "Pending"
                        ? "bg-yellow-100 text-yellow-700 border-yellow-300"
                        : "bg-red-100 text-red-700 border-red-300"
                    }`}
                >
                  {booking.status}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Monthly Revenue */}
        <div className="p-4 md:p-6 mb-6 border border-red-300 rounded-lg w-full md:max-w-xs bg-white shadow-sm">
          <h1 className="text-lg font-semibold text-red-700">Monthly Revenue</h1>
          <p className="text-gray-500">Revenue for the current month</p>
          <p className="text-3xl mt-6 font-bold text-red-600">
            {currency} {data.monthlyRevenue}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
