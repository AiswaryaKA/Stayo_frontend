import React, { useEffect, useState } from 'react';
import { assets, dummyProperties } from '../../assets/assets';

function ManageProperty() {
  const currency = import.meta.env.VITE_CURRENCY || "₹";
  const [properties, setProperties] = useState([]);

  const fetchOwnerProperties = async () => {
    // Simulating API call
    setProperties(dummyProperties[0]); // Access the first array inside dummyProperties
  };

  useEffect(() => {
    fetchOwnerProperties();
  }, []);

  return (
    <div className="px-4 pt-10 md:px-10 w-full">
      
      <h1 className='font-medium text-3xl'>Manage Properties</h1>
      <p className='text-sm md:text-base text-gray-500/90 mt-2'>View all listed properties, update their details, or remove them from the booking platform</p>

      <div className="max-w-6xl w-full rounded-md overflow-hidden border border-red-300 mt-6">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm text-gray-700">
            <thead className="bg-red-50 text-red-600">
              <tr>
                <th className="p-3 font-medium">Property</th>
                <th className="p-3 font-medium max-md:hidden">Type</th>
                <th className="p-3 font-medium">Rent</th>
                <th className="p-3 font-medium max-md:hidden">Availability</th>
                <th className="p-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {properties.map((property, index) => (
                <tr key={index} className="border-t border-red-200 hover:bg-red-50 transition">
                  {/* Property Info */}
                  <td className="p-3 flex items-center gap-3">
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="h-12 w-12 aspect-square rounded-md object-cover border border-red-200"
                    />
                    <div className="max-md:hidden">
                      <p className="font-medium">{property.title}</p>
                      <p className="text-xs text-gray-500">
                        {property.address.city}, {property.address.state}
                      </p>
                    </div>
                  </td>

                  {/* Property Type */}
                  <td className="p-3 max-md:hidden">{property.propertyType}</td>

                  {/* Rent */}
                  <td className="p-3">
                    {currency}{property.rentPerMonth.toLocaleString()}/month
                  </td>

                  {/* Availability */}
                  <td className="p-3 max-md:hidden">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        new Date(property.availabilityDates.startDate) <= new Date()
                          ? 'bg-green-100 text-green-600'
                          : 'bg-yellow-100 text-yellow-600'
                      }`}
                    >
                      {new Date(property.availabilityDates.startDate) <= new Date()
                        ? 'Available'
                        : 'Upcoming'}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="p-3 flex gap-2">
                    <img
                      src={assets.edit_icon}
                      alt="edit"
                      className="h-5 w-5 cursor-pointer hover:scale-110 transition"
                    />
                    <img
                      src={assets.delete_icon}
                      alt="delete"
                      className="h-10 w-10 cursor-pointer hover:scale-110 transition"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ManageProperty;
