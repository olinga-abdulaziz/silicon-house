'use client'
import { useState } from 'react';
import Navbar from "../components/Navbar";
import { FaSearch, FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaHeart, FaShare, FaPhone } from 'react-icons/fa';
import Link from 'next/link';

export default function Houses() {
    const [filters, setFilters] = useState({
        county: '',
        rooms: ''
    });
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    // Kenyan counties for search
    const counties = ['Nairobi', 'Mombasa', 'Kisumu', 'Kisii'];
    const roomOptions = ['1', '2', '3', '4', '5+'];

    const properties = [
        {
            id: 1,
            title: "Modern Apartment in Westlands",
            location: "Nairobi",
            subLocation: "Westlands",
            area: "Westlands",
            image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            price: "Ksh. 80,000 - Ksh. 120,000",
            rooms: 3,
            bathrooms: 2,
            propertyArea: "120 sq ft",
            type: "Apartment",
            featured: true
        },
        {
            id: 2,
            title: "Luxury Villa in Nyali",
            location: "Mombasa",
            subLocation: "Nyali",
            area: "Nyali",
            image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            price: "Ksh. 60,000 - Ksh. 110,000",
            rooms: 5,
            bathrooms: 3,
            propertyArea: "200 sq ft",
            type: "Villa",
            featured: false
        },
        {
            id: 3,
            title: "Cozy Studio in Milimani",
            location: "Kisumu",
            subLocation: "Milimani",
            area: "Milimani",
            image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            price: "Ksh. 45,000 - Ksh. 70,000",
            rooms: 2,
            bathrooms: 1,
            propertyArea: "80 sq ft",
            type: "Studio",
            featured: false
        },
        {
            id: 4,
            title: "Family Home in Kilimani",
            location: "Nairobi",
            subLocation: "Kilimani",
            area: "Kilimani",
            image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            price: "Ksh. 100,000 - Ksh. 160,000",
            rooms: 4,
            bathrooms: 3,
            propertyArea: "180 sq ft",
            type: "House",
            featured: true
        },
        {
            id: 5,
            title: "Beachfront Apartment",
            location: "Mombasa",
            subLocation: "Bamburi",
            area: "Bamburi",
            image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            price: "Ksh. 90,000 - Ksh. 130,000",
            rooms: 3,
            bathrooms: 2,
            propertyArea: "150 sq ft",
            type: "Apartment",
            featured: false
        },
        {
            id: 6,
            title: "Executive Penthouse",
            location: "Nairobi",
            subLocation: "Upperhill",
            area: "Upperhill",
            image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            price: "Ksh. 180,000 - Ksh. 250,000",
            rooms: 5,
            bathrooms: 4,
            propertyArea: "250 sq ft",
            type: "Penthouse",
            featured: true
        }
    ];

    const handleFilterChange = (field, value) => {
        setFilters(prev => ({ 
            ...prev, 
            [field]: value
        }));
    };

    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
    };

    // Filter properties based on search criteria
    const filteredProperties = properties.filter(property => {
        return (
            (!filters.county || property.location === filters.county) &&
            (!filters.rooms || property.rooms.toString() === filters.rooms)
        );
    });

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
            <Navbar />
            
             {/* Compact Hero Section with Search */}
            <section className="bg-transparent text-white py-8">
                <div className="container mx-auto px-4 text-center animate-[fadeIn_0.6s_ease-out_forwards]">
                    <div className='flex justify-between'>
                        <h2 className="text-3xl font-bold text-white">Available Properties</h2>
                    <button
                        onClick={toggleSearch}
                        className="mb-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200"
                    >
                        <FaSearch className="h-5 w-5" />
                    </button>
                    </div>
                   
                    {isSearchOpen && (
                        <div className="max-w-lg mx-auto bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20 animate-[slideUp_0.6s_ease-out_forwards]">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <div>
                                    <label htmlFor="county" className="block text-xs font-medium text-white mb-1">
                                        County
                                    </label>
                                    <div className="relative">
                                        <FaMapMarkerAlt className="absolute top-1/2 left-3 transform -translate-y-1/2 text-white/80 h-4 w-4" />
                                        <select
                                            id="county"
                                            value={filters.county}
                                            onChange={(e) => handleFilterChange('county', e.target.value)}
                                            className="w-full pl-9 pr-3 py-2 bg-white/10 border border-white/30 rounded-lg text-white text-sm placeholder:text-white/50 focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-200"
                                        >
                                            <option value="">Select County</option>
                                            {counties.map(county => (
                                                <option key={county} value={county} className="text-gray-900">
                                                    {county}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="rooms" className="block text-xs font-medium text-white mb-1">
                                        Number of Rooms
                                    </label>
                                    <div className="relative">
                                        <FaBed className="absolute top-1/2 left-3 transform -translate-y-1/2 text-white/80 h-4 w-4" />
                                        <select
                                            id="rooms"
                                            value={filters.rooms}
                                            onChange={(e) => handleFilterChange('rooms', e.target.value)}
                                            className="w-full pl-9 pr-3 py-2 bg-white/10 border border-white/30 rounded-lg text-white text-sm placeholder:text-white/50 focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-200"
                                        >
                                            <option value="">Select Rooms</option>
                                            {roomOptions.map(rooms => (
                                                <option key={rooms} value={rooms} className="text-gray-900">
                                                    {rooms} {rooms === '5+' ? 'Rooms' : 'Rooms'}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <button
                                className="mt-4 w-full px-4 py-2 bg-white text-gray-900 rounded-lg font-semibold text-sm flex items-center justify-center gap-2 hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200"
                            >
                                <FaSearch className="h-4 w-4" /> Search Properties
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* Properties Section */}
            <section className="py-2  bg-transparent">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-center mb-8 animate-[fadeIn_0.6s_ease-out_forwards]">
                        <div className="flex gap-2">
                            <button
                                onClick={() => setFilters({ county: '', rooms: '' })}
                                className="px-4 py-2 bg-white text-gray-900 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-200"
                            >
                                All Properties
                            </button>
                            <button
                                onClick={() => setFilters(prev => ({ ...prev, featured: true }))}
                                className="px-4 py-2 bg-white/10 border border-white/30 text-white rounded-lg font-semibold hover:bg-white/20 transition-all duration-200"
                            >
                                Featured
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProperties.map((property, index) => (
                            <div
                                key={property.id}
                                className="bg-white/10 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border border-white/20 transition-all duration-300 animate-[slideUp_0.6s_ease-out_forwards] overflow-hidden"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="relative">
                                    <img 
                                        src={property.image} 
                                        alt={property.title} 
                                        className="w-full h-64 object-cover"
                                    />
                                    {property.featured && (
                                        <div className="absolute top-4 left-4 bg-yellow-400 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                                            Featured
                                        </div>
                                    )}
                                    <div className="absolute top-4 right-4 flex gap-2">
                                        <button className="bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition-all duration-200">
                                            <FaHeart className="text-white" />
                                        </button>
                                        <button className="bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/30 transition-all duration-200">
                                            <FaShare className="text-white" />
                                        </button>
                                    </div>
                                </div>
                                
                                <div className="p-6">
                                    <div className="flex items-center gap-2 mb-3">
                                        <FaMapMarkerAlt className="text-white/80" />
                                        <span className="text-white/80 text-sm">{property.location}, {property.subLocation}</span>
                                    </div>
                                    
                                    <h3 className="text-xl font-bold text-white mb-3">{property.title}</h3>
                                    
                                    <div className="flex items-center gap-6 mb-4 text-white/80">
                                        <div className="flex items-center gap-1">
                                            <FaBed />
                                            <span className="text-sm">{property.rooms} Beds</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <FaBath />
                                            <span className="text-sm">{property.bathrooms} Baths</span>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            <FaRulerCombined />
                                            <span className="text-sm">{property.propertyArea}</span>
                                        </div>
                                    </div>
                                    
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="text-base font-bold text-white">{property.price.split('-')[0].trim()}</p>
                                            <p className="text-xs text-white/80">per month</p>
                                        </div>
                                        <Link
                                            href={`/houses/${property.id}`}
                                            className="bg-white text-gray-900 px-6 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200"
                                        >
                                            <FaPhone /> View Details
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}