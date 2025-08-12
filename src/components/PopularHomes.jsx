import React from "react";

const properties = [
  {
    id: 1,
    image: "https://www.phillyaptrentals.com/wp-content/uploads/2020/12/apartment-building-what-makes-good-apartment-building-scaled.jpg",
    title: "Flat in Bangalore Urban",
    price: "₹5,478 for 2 nights",
    rating: 5.0,
    tag: "Guest favourite"
  },
  {
    id: 2,
    image: "https://wallpaperaccess.com/full/9434484.jpg",
    title: "Apartment in Bangalore Urban",
    price: "₹6,504 for 2 nights",
    rating: 4.91,
    tag: "Guest favourite"
  },
  {
    id: 3,
    image: "https://png.pngtree.com/thumb_back/fw800/background/20230615/pngtree-some-lights-on-the-path-around-some-residential-apartments-at-night-image_2897398.jpg",
    title: "Room in Bangalore Urban",
    price: "₹2,544 for 2 nights",
    rating: 4.93,
    tag: "Guest favourite"
  },
  {
    id: 4,
    image: "https://i.pinimg.com/originals/ec/e5/3c/ece53cf5967ad80ec7faa5bce298644c.jpg",
    title: "Hotel in Bangalore Urban",
    price: "₹1,998 for 2 nights",
    rating: 5.0
  },
  {
    id: 5,
    image: "https://res.cloudinary.com/lastminute-contenthub/s--NIWLO7tj--/c_limit,h_420,w_630/f_auto/q_auto:eco/v1/Hub-Live/Sites/AEMImport/outside_2_ow4f6k",
    title: "Flat in Bangalore Urban",
    price: "₹3,709 for 2 nights",
    rating: 4.81,
    tag: "Guest favourite"
  },
  {
    id: 6,
    image: "https://cdnassets.hw.net/6e/30/c6ebf9a843edaa95215a3d287959/domain.jpg",
    title: "Flat in Kassavanahalli",
    price: "₹5,364 for 2 nights",
    rating: 5.0
  }
];

export default function PopularHomes() {
  return (
    <section className="px-4 py-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl md:text-2xl font-semibold">
          Popular homes in Bengaluru
        </h2>
        <a
          href="#"
          className="text-sm text-red-800 hover:underline whitespace-nowrap"
        >
          View all →
        </a>
      </div>

      {/* Scrollable container */}
      <div className="mt-4 flex space-x-4 overflow-x-auto scrollbar-hide">
        {properties.map((property) => (
          <div
            key={property.id}
            className="min-w-[220px] sm:min-w-[250px] md:min-w-[280px] bg-white rounded-xl shadow hover:shadow-lg transition-shadow duration-300"
          >
            {/* Image container */}
            <div className="relative">
              <img
                src={property.image}
                alt={property.title}
                className="rounded-t-xl h-40 w-full object-cover"
              />
              {property.tag && (
                <span className="absolute top-2 left-2 bg-white px-2 py-1 text-xs rounded-full font-medium text-red-800">
                  {property.tag}
                </span>
              )}
              <button className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:bg-gray-100">
                ❤️
              </button>
            </div>

            {/* Card content */}
            <div className="p-3">
              <h3 className="text-sm font-medium truncate">{property.title}</h3>
              <p className="text-sm text-gray-600">{property.price}</p>
              <p className="text-sm font-semibold">★ {property.rating}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
