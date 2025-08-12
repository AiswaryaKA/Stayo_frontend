import React, { useState } from "react";
import { assets } from "../../assets/assets";
import { useNavigate } from "react-router-dom";

function AddPropertyModal() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(true);
  const [images, setImages] = useState([]);
  const [property, setProperty] = useState({
    title: "",
    description: "",
    address: {
      street: "",
      city: "",
      state: "",
      country: "",
      postalCode: "",
      geoLocation: { lat: "", lng: "" },
    },
    rentPerMonth: "",
    amenities: [],
    propertyType: "",
    availabilityDates: { startDate: "", endDate: "" },
    images: [],
  });

  const amenitiesList = ["Sea View", "Swimming Pool", "Gym", "WiFi", "Security"];

  const handleClose = () => {
    setIsOpen(false);
    navigate("/property-owner/manage-property");
  };

  const handleChange = (field, value) => {
    setProperty((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddressChange = (field, value) => {
    setProperty((prev) => ({
      ...prev,
      address: { ...prev.address, [field]: value },
    }));
  };

  const handleGeoChange = (field, value) => {
    setProperty((prev) => ({
      ...prev,
      address: {
        ...prev.address,
        geoLocation: { ...prev.address.geoLocation, [field]: value },
      },
    }));
  };

  const handleAmenityToggle = (amenity) => {
    setProperty((prev) => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter((a) => a !== amenity)
        : [...prev.amenities, amenity],
    }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    setProperty((prev) => ({
      ...prev,
      images: files.map((file) => URL.createObjectURL(file)),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Property submitted:", property);
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-3">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto p-5 relative animate-fadeIn">
        
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 text-red-900 hover:text-red-800 text-2xl font-bold transition"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold text-red-900 mb-4 text-center">
          Add New Property
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 text-gray-800">
          
          {/* Image Upload */}
          <div className="flex flex-col items-center">
            <label htmlFor="property-images" className="cursor-pointer flex flex-wrap gap-2 justify-center">
              {images.length > 0 ? (
                images.map((file, i) => (
                  <img
                    key={i}
                    src={URL.createObjectURL(file)}
                    alt={`Preview ${i}`}
                    className="h-20 w-20 rounded object-cover shadow-lg"
                  />
                ))
              ) : (
                <img
                  src={assets.upload_icon}
                  alt="Upload"
                  className="h-20 w-20 rounded object-cover shadow-lg"
                />
              )}
              <input
                type="file"
                id="property-images"
                accept="image/*"
                multiple
                hidden
                onChange={handleImageUpload}
              />
            </label>
            <p className="text-xs sm:text-sm text-gray-500 mt-1 text-center">
              Upload property image(s)
            </p>
          </div>

          {/* Title */}
          <input
            type="text"
            placeholder="Property Title"
            value={property.title}
            onChange={(e) => handleChange("title", e.target.value)}
            className="border border-red-300 rounded px-3 py-2 focus:outline-none focus:border-red-800"
            required
          />

          {/* Description */}
          <textarea
            rows="3"
            placeholder="Property Description"
            value={property.description}
            onChange={(e) => handleChange("description", e.target.value)}
            className="border border-red-300 rounded px-3 py-2 focus:outline-none focus:border-red-800"
            required
          ></textarea>

          {/* Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {["street", "city", "state", "country", "postalCode"].map((field) => (
              <input
                key={field}
                type="text"
                placeholder={field.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase())}
                value={property.address[field]}
                onChange={(e) => handleAddressChange(field, e.target.value)}
                className="border border-red-300 rounded px-3 py-2 focus:outline-none focus:border-red-800"
                required
              />
            ))}
          </div>

          {/* Geo Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="number"
              step="any"
              placeholder="Latitude"
              value={property.address.geoLocation.lat}
              onChange={(e) => handleGeoChange("lat", e.target.value)}
              className="border border-red-300 rounded px-3 py-2 focus:outline-none focus:border-red-800"
            />
            <input
              type="number"
              step="any"
              placeholder="Longitude"
              value={property.address.geoLocation.lng}
              onChange={(e) => handleGeoChange("lng", e.target.value)}
              className="border border-red-300 rounded px-3 py-2 focus:outline-none focus:border-red-800"
            />
          </div>

          {/* Rent */}
          <input
            type="number"
            placeholder="Rent Per Month"
            value={property.rentPerMonth}
            onChange={(e) => handleChange("rentPerMonth", e.target.value)}
            className="border border-red-300 rounded px-3 py-2 focus:outline-none focus:border-red-800"
            required
          />

          {/* Property Type */}
          <select
            value={property.propertyType}
            onChange={(e) => handleChange("propertyType", e.target.value)}
            className="border border-red-300 rounded px-3 py-2 focus:outline-none focus:border-red-800"
            required
          >
            <option value="">Select Property Type</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
            <option value="Villa">Villa</option>
            <option value="Studio">Studio</option>
          </select>

          {/* Amenities */}
          <div className="flex flex-wrap gap-2">
            {amenitiesList.map((amenity) => (
              <label key={amenity} className="flex items-center gap-1">
                <input
                  type="checkbox"
                  checked={property.amenities.includes(amenity)}
                  onChange={() => handleAmenityToggle(amenity)}
                  className="text-red-800"
                />
                <span>{amenity}</span>
              </label>
            ))}
          </div>

          {/* Availability */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="date"
              value={property.availabilityDates.startDate}
              onChange={(e) =>
                setProperty((prev) => ({
                  ...prev,
                  availabilityDates: {
                    ...prev.availabilityDates,
                    startDate: e.target.value,
                  },
                }))
              }
              className="border border-red-300 rounded px-3 py-2 focus:outline-none focus:border-red-800"
            />
            <input
              type="date"
              value={property.availabilityDates.endDate}
              onChange={(e) =>
                setProperty((prev) => ({
                  ...prev,
                  availabilityDates: {
                    ...prev.availabilityDates,
                    endDate: e.target.value,
                  },
                }))
              }
              className="border border-red-300 rounded px-3 py-2 focus:outline-none focus:border-red-800"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-6 bg-red-900 hover:bg-red-800 text-white px-4 py-2 rounded font-medium transition"
          >
            Save Property
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddPropertyModal;
