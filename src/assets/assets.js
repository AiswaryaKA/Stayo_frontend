import logo from '../assets/logo-house.png'
import bgHouse from '../assets/bg-house.jpg'
import search_icon from '../assets/search_icon.svg'
import instagram_logo from '../assets/instagram_logo.svg'
import facebook_logo from '../assets/facebook_logo.svg'
import twitter_logo from '../assets/twitter_logo.svg'
import gmail_logo from '../assets/gmail_logo.svg'
import dashboardIcon from "../assets/dashboardIcon.svg";
import dashboardIconColored from "../assets/dashboardIconColored.svg"
import addIconColored from "../assets/addIconColored.svg"
import listIcon from "../assets/listIcon.svg"
import listIconColored from "../assets/listIconColored.svg"
import user_profile from "../assets/user_profile.png"
import upload_icon from "../assets/upload_icon.svg"
import users_icon from "../assets/users_icon.svg"
import location_icon from "../assets/location_icon.svg"
import arrow_icon from "../assets/arrow_icon.svg"
import star_icon from "../assets/star_icon.svg"
import check_icon from "../assets/check_icon.svg"
import tick_icon from "../assets/tick_icon.svg"
import delete_icon from "../assets/delete_icon.svg"
import eye_icon from "../assets/eye_icon.svg"
import eye_close_icon from "../assets/eye_close_icon.svg"
import filter_icon from "../assets/filter_icon.svg"
import edit_icon from "../assets/edit_icon.svg"
import calendar_icon_colored from "../assets/calendar_icon_colored.svg"
import location_icon_colored from "../assets/location_icon_colored.svg"
import addIcon from "../assets/addIcon.svg"
import house_icon from "../assets/house_icon.png"


export const assets = {
    logo,
    bgHouse,
    search_icon,
    instagram_logo,
    facebook_logo,
    twitter_logo,
    gmail_logo,
    dashboardIcon,
    dashboardIconColored,
    addIcon,
    addIconColored,
    listIcon,
    listIconColored,
    user_profile,
    users_icon,
    upload_icon,
    location_icon,
    arrow_icon,
    star_icon,
    check_icon,
    tick_icon,
    delete_icon,
    eye_icon,
    eye_close_icon,
    filter_icon,
    edit_icon,
    calendar_icon_colored,
    location_icon_colored,
    house_icon,
    
}
export const cityList = ['Thrissur', 'Kochi', 'Idappily', 'Kozhikode', 'Wayanad' , 'Banglore' , 'Hyderabad']

export const dummyUserData = {
  "_id": "6847f7cab3d8daecdb517095",
  "name": "Property Renter",
  "email": "renter@example.com",
  "role": "property-renter",
  "image": user_profile,
}


export const menuLinks = [
    { name: "Home", path: "/" },
    { name: "Properties", path: "/properties" },
    { name: "My Bookings", path: "/my-bookings" },
]


export const ownerMenuLinks = [
    { name: "Dashboard", path: "/property-owner", icon: dashboardIcon, coloredIcon: dashboardIconColored },
    { name: "AddProperty", path: "/property-owner/add-property", icon: addIcon, coloredIcon: addIconColored },
    { name: "ManageProperty", path: "/property-owner/manage-property", icon: house_icon, coloredIcon: house_icon },
    { name: "ManageBookings", path: "/property-owner/manage-bookings", icon: listIcon, coloredIcon: listIconColored },
]

export const dummyProperties = [
    [
  {
    "title": "Luxury Sea View Apartment",
    "description": "A modern 3-bedroom apartment with breathtaking sea views and premium amenities.",
    "address": {
      "street": "12 Marine Drive",
      "city": "Mumbai",
      "state": "Maharashtra",
      "country": "India",
      "postalCode": "400001",
      "geoLocation": {
        "lat": 18.943,
        "lng": 72.8238
      }
    },
    "rentPerMonth": 75000,
    "amenities": ["Sea View", "Swimming Pool", "Gym", "WiFi", "Security"],
    "propertyType": "Apartment",
    "availabilityDates": {
      "startDate": "2025-08-15",
      "endDate": "2026-08-15"
    },
    "images": [
      "https://example.com/images/apartment-seaview-1.jpg",
      "https://example.com/images/apartment-seaview-2.jpg"
    ]
  },
  {
    "title": "Spacious Family House with Garden",
    "description": "A 5-bedroom house with a large garden, ideal for families who value space and privacy.",
    "address": {
      "street": "45 Green Valley Road",
      "city": "Bangalore",
      "state": "Karnataka",
      "country": "India",
      "postalCode": "560034",
      "geoLocation": {
        "lat": 12.9352,
        "lng": 77.6245
      }
    },
    "rentPerMonth": 60000,
    "amenities": ["Garden", "Parking", "Pet Friendly", "Water Heater", "Security"],
    "propertyType": "House",
    "availabilityDates": {
      "startDate": "2025-09-01",
      "endDate": "2026-09-01"
    },
    "images": [
      "https://example.com/images/house-garden-1.jpg",
      "https://example.com/images/house-garden-2.jpg"
    ]
  },
  {
    "title": "Modern Studio in City Center",
    "description": "Compact and stylish studio apartment, perfect for young professionals.",
    "address": {
      "street": "78 Lake View Road",
      "city": "Hyderabad",
      "state": "Telangana",
      "country": "India",
      "postalCode": "500001",
      "geoLocation": {
        "lat": 17.385,
        "lng": 78.4867
      }
    },
    "rentPerMonth": 18000,
    "amenities": ["WiFi", "Air Conditioning", "Elevator Access", "Security"],
    "propertyType": "Studio",
    "availabilityDates": {
      "startDate": "2025-08-20",
      "endDate": "2026-08-20"
    },
    "images": [
      "https://example.com/images/studio-citycenter-1.jpg",
      "https://example.com/images/studio-citycenter-2.jpg"
    ]
  },
  {
    "title": "Luxury Villa with Private Pool",
    "description": "A lavish villa featuring 4 bedrooms, private pool, and landscaped gardens.",
    "address": {
      "street": "101 Palm Grove",
      "city": "Goa",
      "state": "Goa",
      "country": "India",
      "postalCode": "403001",
      "geoLocation": {
        "lat": 15.2993,
        "lng": 74.124
      }
    },
    "rentPerMonth": 150000,
    "amenities": ["Private Pool", "Garden", "WiFi", "Security", "Air Conditioning"],
    "propertyType": "Villa",
    "availabilityDates": {
      "startDate": "2025-08-10",
      "endDate": "2026-08-10"
    },
    "images": [
      "https://example.com/images/villa-pool-1.jpg",
      "https://example.com/images/villa-pool-2.jpg"
    ]
  },
  {
    "title": "Charming Countryside Home",
    "description": "A peaceful home surrounded by nature, perfect for long-term stays.",
    "address": {
      "street": "22 Hilltop Lane",
      "city": "Shimla",
      "state": "Himachal Pradesh",
      "country": "India",
      "postalCode": "171001",
      "geoLocation": {
        "lat": 31.1048,
        "lng": 77.1734
      }
    },
    "rentPerMonth": 40000,
    "amenities": ["Fireplace", "Mountain View", "Garden", "Pet Friendly"],
    "propertyType": "House",
    "availabilityDates": {
      "startDate": "2025-08-25",
      "endDate": "2026-08-25"
    },
    "images": [
      "https://example.com/images/countryside-home-1.jpg",
      "https://example.com/images/countryside-home-2.jpg"
    ]
  }
]

]


export const dummyBookings = [
  {
    bookingId: "BK-1001",
    propertyTitle: "Luxury Sea View Apartment",
    tenantName: "Rahul Sharma",
    startDate: "2025-08-16",
    endDate: "2025-08-20",
    price: 25000,
    status: "Confirmed"
  },
  {
    bookingId: "BK-1002",
    propertyTitle: "Spacious Family House with Garden",
    tenantName: "Priya Singh",
    startDate: "2025-09-05",
    endDate: "2025-09-10",
    price: 30000,
    status: "Pending"
  },
  {
    bookingId: "BK-1003",
    propertyTitle: "Modern Studio in City Center",
    tenantName: "Amit Verma",
    startDate: "2025-08-22",
    endDate: "2025-08-24",
    price: 9000,
    status: "Cancelled"
  },
  {
    bookingId: "BK-1004",
    propertyTitle: "Luxury Villa with Private Pool",
    tenantName: "Neha Kapoor",
    startDate: "2025-08-12",
    endDate: "2025-08-18",
    price: 90000,
    status: "Confirmed"
  },
  {
    bookingId: "BK-1005",
    propertyTitle: "Charming Countryside Home",
    tenantName: "Vikas Gupta",
    startDate: "2025-08-26",
    endDate: "2025-08-30",
    price: 20000,
    status: "Confirmed"
  }
];



export const dummyDashboardData = {
  totalProperties: 5,
  totalBookings: 15,
  pendingBookings: 2,
  confirmedBookings: 10,
  cancelledBookings: 3,
  recentBookings: [
    {
      propertyTitle: "Luxury Sea View Apartment",
      tenantName: "Rahul Sharma",
      createdAt: "2025-08-10T10:30:00Z",
      price: 25000,
      status: "Confirmed"
    },
    {
      propertyTitle: "Luxury Villa with Private Pool",
      tenantName: "Neha Kapoor",
      createdAt: "2025-08-09T14:45:00Z",
      price: 90000,
      status: "Confirmed"
    },
    {
      propertyTitle: "Modern Studio in City Center",
      tenantName: "Amit Verma",
      createdAt: "2025-08-08T09:15:00Z",
      price: 9000,
      status: "Cancelled"
    }
  ],
  monthlyRevenue: 120000 // for the current month
};

