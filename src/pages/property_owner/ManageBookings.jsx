import React, { useEffect, useState } from "react";
import { dummyBookings, assets } from "../../assets/assets";

function ManageBookings() {
  const currency = import.meta.env.VITE_CURRENCY || "₹";
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    setBookings(dummyBookings);
  }, []);

  return (
    <div className="px-4 pt-10 md:px-10 w-full">
      <h1 className='font-medium text-3xl'>Manage Bookings</h1>
      <p className='text-sm md:text-base text-gray-500/90 mt-2'>Track all customer bookings, approve or cancel requests, and manage booking statuses.</p>

      {/* Desktop Table View */}
      <div className="hidden md:block mt-6 border border-red-300 rounded-lg overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm text-gray-600">
            <thead className="bg-red-50 text-red-700">
              <tr>
                <th className="p-3 font-semibold">Property</th>
                <th className="p-3 font-semibold">Tenant</th>
                <th className="p-3 font-semibold">Date Range</th>
                <th className="p-3 font-semibold">Total</th>
                <th className="p-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, index) => (
                <tr
                  key={index}
                  className="border-t border-gray-200 hover:bg-red-50 transition"
                >
                  <td className="p-3">{booking.propertyTitle}</td>
                  <td className="p-3">{booking.tenantName}</td>
                  <td className="p-3">
                    {booking.startDate} → {booking.endDate}
                  </td>
                  <td className="p-3">
                    {currency}
                    {booking.price}
                  </td>
                  <td className="p-3">
                    {booking.status === "Pending" ? (
                      <select className="px-2 py-1 text-sm border border-red-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400">
                        <option value="Pending">Pending</option>
                        <option value="Cancelled">Cancelled</option>
                        <option value="Confirmed">Confirmed</option>
                      </select>
                    ) : (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          booking.status === "Confirmed"
                            ? "bg-green-100 text-green-600"
                            : booking.status === "Pending"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-red-100 text-red-600"
                        }`}
                      >
                        {booking.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden mt-6 space-y-4">
        {bookings.map((booking, index) => (
          <div
            key={index}
            className="p-4 border border-red-300 rounded-lg shadow-sm bg-white"
          >
            <p className="font-semibold text-red-700">
              {booking.propertyTitle}
            </p>
            <p className="text-sm text-gray-500">{booking.tenantName}</p>
            <p className="text-sm text-gray-500 mt-1">
              {booking.startDate} → {booking.endDate}
            </p>
            <p className="font-medium mt-1">
              {currency}
              {booking.price}
            </p>
            <div className="mt-3">
              {booking.status === "Pending" ? (
                <select className="px-2 py-1 text-sm border border-red-300 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-red-400">
                  <option value="Pending">Pending</option>
                  <option value="Cancelled">Cancelled</option>
                  <option value="Confirmed">Confirmed</option>
                </select>
              ) : (
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    booking.status === "Confirmed"
                      ? "bg-green-100 text-green-600"
                      : booking.status === "Pending"
                      ? "bg-yellow-100 text-yellow-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {booking.status}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManageBookings;
