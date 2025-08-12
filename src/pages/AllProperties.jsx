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
  },
  {
    id: 7,
    image: "https://cdnassets.hw.net/6e/30/c6ebf9a843edaa95215a3d287959/domain.jpg",
    title: "Flat in Kassavanahalli",
    price: "₹5,364 for 2 nights",
    rating: 5.0
  },
  {
    id: 8,
    image: "https://res.cloudinary.com/lastminute-contenthub/s--NIWLO7tj--/c_limit,h_420,w_630/f_auto/q_auto:eco/v1/Hub-Live/Sites/AEMImport/outside_2_ow4f6k",
    title: "Flat in Bangalore Urban",
    price: "₹3,709 for 2 nights",
    rating: 4.81,
    tag: "Guest favourite"
  },
  {
    id: 9,
    image: "https://wallpaperaccess.com/full/9434484.jpg",
    title: "Apartment in Bangalore Urban",
    price: "₹6,504 for 2 nights",
    rating: 4.91,
    tag: "Guest favourite"
  },
  {
    id: 10,
    image: "https://www.phillyaptrentals.com/wp-content/uploads/2020/12/apartment-building-what-makes-good-apartment-building-scaled.jpg",
    title: "Flat in Bangalore Urban",
    price: "₹5,478 for 2 nights",
    rating: 5.0,
    tag: "Guest favourite"
  },
];

function AllProperties() {
  return (
    <div className="px-5 py-8">
      <h2 className="text-xl font-semibold mb-5">
        Popular homes in Bengaluru
      </h2>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {properties.map((property) => (
          <div
            key={property.id}
            className="rounded-xl overflow-hidden shadow hover:shadow-lg transition duration-200 bg-white"
          >
            <div className="relative">
              <img
                src={property.image}
                alt={property.title}
                className="w-full h-48 object-cover"
              />
              {property.badge && (
                <span className="absolute top-2 left-2 bg-white text-xs font-medium px-3 py-1 rounded-full shadow">
                  {property.badge}
                </span>
              )}
              <button className="absolute top-2 right-2 bg-white p-1 rounded-full shadow hover:scale-105 transition">
                🖤
              </button>
            </div>
            <div className="p-3">
              <h3 className="text-sm font-semibold">{property.title}</h3>
              <p className="text-gray-500 text-sm">{property.price}</p>
              <p className="text-gray-600 text-sm">⭐ {property.rating}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AllProperties;
