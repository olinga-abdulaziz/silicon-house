'use client'
import Link from "next/link";
import NavbarAgent from "../components/Navbar-Agent";
import { FaEdit, FaTrash } from "react-icons/fa";

// Placeholder house data
const houses = [
  {
    id: 1,
    title: "Three Bedroom Apartment",
    description: "A spacious apartment with modern amenities in a serene environment.",
    rent: "4,500",
    imageUrl: "https://images.unsplash.com/photo-1580587771525-78b9dba3b8b1",
  },
  {
    id: 2,
    title: "Studio Loft",
    description: "Chic studio loft, perfect for a single professional or a couple.",
    rent: "3,000",
    imageUrl: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
  },
  {
    id: 3,
    title: "Family Home",
    description: "A cozy family home with a large backyard and plenty of natural light.",
    rent: "6,000",
    imageUrl: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
  },
];

// HouseCard component
const HouseCard = ({ house }) => {
  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border border-white/20 transition-all duration-300 overflow-hidden animate-[slideUp_0.6s_ease-out_forwards]">
      <img
        src={house.imageUrl}
        alt={house.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h2 className="text-lg font-bold text-white mb-2">{house.title}</h2>
        <p className="text-white/80 text-sm mb-3">{house.description}</p>
        <p className="text-base font-bold text-white mb-4">
          Rent: Ksh. {house.rent}
        </p>
        <div className="flex gap-3">
          <Link href={`/landlord/edit-house/${house.id}`}>
            <button className="flex-1 py-2 px-4 bg-white/20 border border-white/30 rounded-lg text-sm font-semibold text-white hover:bg-white/30 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200 flex items-center justify-center gap-2">
              <FaEdit className="h-4 w-4" /> Edit
            </button>
          </Link>
          <button className="flex-1 py-2 px-4 bg-red-500/20 border border-red-500/30 rounded-lg text-sm font-semibold text-red-400 hover:bg-red-500/30 focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200 flex items-center justify-center gap-2">
            <FaTrash className="h-4 w-4" /> Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default function Landlord() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
      <NavbarAgent />
      <div className="container mx-auto p-4 md:p-6 lg:p-8">
        <header className="flex justify-between items-center mb-6 animate-[fadeIn_0.6s_ease-out_forwards]">
          <h1 className="text-2xl md:text-3xl font-bold text-white">Your Houses</h1>
          <Link href="/landlord/new-house">
            <button className="bg-white text-gray-900 font-semibold py-2 px-6 rounded-lg shadow-md hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200 flex items-center gap-2 animate-[slideUp_0.6s_ease-out_forwards_0.2s]">
              <FaEdit className="h-4 w-4" /> Add New House
            </button>
          </Link>
        </header>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {houses.map((house, index) => (
            <HouseCard key={house.id} house={house} style={{ animationDelay: `${index * 0.1}s` }} />
          ))}
        </div>
      </div>
    </div>
  );
}