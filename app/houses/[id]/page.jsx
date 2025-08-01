'use client'
import { useState } from 'react';
import { useParams } from 'next/navigation';
import Navbar from "../../components/Navbar";
import { FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaHeart, FaShare, FaPhone, FaEnvelope, FaWifi, FaParking, FaSnowflake, FaShieldAlt, FaUtensils, FaDumbbell, FaTimes, FaCreditCard, FaCheck } from 'react-icons/fa';
import Link from 'next/link';

export default function BedroomDetail() {
    const params = useParams();
    const { id } = params;
    const [activeImage, setActiveImage] = useState(0);
    const [showModal, setShowModal] = useState(false);
    const [paymentConfirmed, setPaymentConfirmed] = useState(false);

    // Sample property data - in real app, this would come from API
    const property = {
        id: id,
        title: "Modern 3-Bedroom Apartment in Westlands",
        location: "Nairobi, Westlands",
        address: "Westlands Mall, Nairobi, Kenya",
        price: "Ksh. 80,000",
        priceType: "per month",
        deposit: "Ksh. 160,000",
        rooms: 3,
        bathrooms: 2,
        area: "120 sq ft",
        type: "Apartment",
        description: "This beautifully furnished 3-bedroom apartment is located in the heart of Westlands, Nairobi. Perfect for professionals or families seeking modern amenities and convenient access to shopping, restaurants, and business centers.",
        longDescription: "This stunning apartment features an open-concept living area with floor-to-ceiling windows that flood the space with natural light. The modern kitchen comes fully equipped with stainless steel appliances and granite countertops. Each bedroom is spacious with built-in wardrobes and large windows. The master bedroom includes an en-suite bathroom with a walk-in shower. The apartment also features a private balcony with city views, perfect for morning coffee or evening relaxation.",
        images: [
            "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        ],
        amenities: [
            { name: "WiFi", icon: FaWifi, available: true },
            { name: "Parking", icon: FaParking, available: true },
            { name: "Air Conditioning", icon: FaSnowflake, available: true },
            { name: "Security", icon: FaShieldAlt, available: true },
            { name: "Kitchen", icon: FaUtensils, available: true },
            { name: "Gym", icon: FaDumbbell, available: false }
        ],
        features: [
            "Fully Furnished",
            "Modern Appliances",
            "Balcony",
            "City View",
            "Built-in Wardrobes",
            "En-suite Master Bedroom",
            "24/7 Security",
            "Gated Community"
        ],
        contact: {
            agent: "Sarah Johnson",
            phone: "+254 700 123 456",
            email: "sarah.johnson@siliconhouse.com",
            available: "Mon-Fri: 9AM-6PM"
        },
        availability: "Available Now",
        leaseTerm: "12 months minimum",
        petsAllowed: "No pets allowed",
        smoking: "No smoking"
    };

    const handleContactAgent = () => {
        setShowModal(true);
        setPaymentConfirmed(false);
    };

    const handlePaymentConfirm = () => {
        setPaymentConfirmed(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setPaymentConfirmed(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-700 via-purple-700 to-pink-500">
            <Navbar />
            
            {/* Hero Section */}
            <section className="bg-gray-200 py-8">
                <div className="container mx-auto px-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                        <Link href="/houses" className="hover:text-blue-600">Properties</Link>
                        <span>/</span>
                        <span>Bedroom {id}</span>
                    </div>
                    
                    <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{property.title}</h1>
                    <div className="flex items-center gap-2 text-gray-600 mb-6">
                        <FaMapMarkerAlt className="text-blue-600" />
                        <span>{property.location}</span>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="py-8">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column - Images and Details */}
                        <div className="lg:col-span-2">
                            {/* Image Gallery */}
                            <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
                                <div className="relative">
                                    <img 
                                        src={property.images[activeImage]} 
                                        alt={property.title}
                                        className="w-full h-96 object-cover"
                                    />
                                    <div className="absolute top-4 right-4 flex gap-2">
                                        <button className="bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
                                            <FaHeart className="text-gray-600" />
                                        </button>
                                        <button className="bg-white/80 backdrop-blur-sm p-2 rounded-full hover:bg-white transition-colors">
                                            <FaShare className="text-gray-600" />
                                        </button>
                                    </div>
                                </div>
                                
                                {/* Thumbnail Images */}
                                <div className="p-4">
                                    <div className="flex gap-2 overflow-x-auto">
                                        {property.images.map((image, index) => (
                                            <button
                                                key={index}
                                                onClick={() => setActiveImage(index)}
                                                className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden ${
                                                    activeImage === index ? 'ring-2 ring-blue-600' : ''
                                                }`}
                                            >
                                                <img 
                                                    src={image} 
                                                    alt={`View ${index + 1}`}
                                                    className="w-full h-full object-cover"
                                                />
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Property Details */}
                            <div className="bg-white rounded-xl shadow-lg p-8 mb-8">
                                <h2 className="text-2xl font-bold text-gray-900 mb-6">Property Details</h2>
                                
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                    <div className="flex items-center gap-3">
                                        <FaBed className="text-2xl text-blue-600" />
                                        <div>
                                            <p className="text-sm text-gray-600">Bedrooms</p>
                                            <p className="font-semibold">{property.rooms}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <FaBath className="text-2xl text-blue-600" />
                                        <div>
                                            <p className="text-sm text-gray-600">Bathrooms</p>
                                            <p className="font-semibold">{property.bathrooms}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <FaRulerCombined className="text-2xl text-blue-600" />
                                        <div>
                                            <p className="text-sm text-gray-600">Area</p>
                                            <p className="font-semibold">{property.area}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="mb-8">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
                                    <p className="text-gray-700 leading-relaxed mb-4">{property.description}</p>
                                    <p className="text-gray-700 leading-relaxed">{property.longDescription}</p>
                                </div>

                                {/* Features */}
                                <div className="mb-8">
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Features</h3>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {property.features.map((feature, index) => (
                                            <div key={index} className="flex items-center gap-2">
                                                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                                <span className="text-gray-700">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Amenities */}
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Amenities</h3>
                                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                        {property.amenities.map((amenity, index) => (
                                            <div key={index} className="flex items-center gap-3">
                                                <amenity.icon className={`text-lg ${amenity.available ? 'text-green-600' : 'text-gray-400'}`} />
                                                <span className={`text-sm ${amenity.available ? 'text-gray-700' : 'text-gray-400'}`}>
                                                    {amenity.name}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Contact and Pricing */}
                        <div className="lg:col-span-1">
                            {/* Pricing Card */}
                            <div className="bg-white rounded-xl shadow-lg p-6 mb-6 sticky top-24">
                                <div className="text-center mb-6">
                                    <div className="text-3xl font-bold text-blue-600 mb-1">{property.price}</div>
                                    <div className="text-gray-600">{property.priceType}</div>
                                </div>

                                <div className="space-y-4 mb-6">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Deposit</span>
                                        <span className="font-semibold">{property.deposit}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Availability</span>
                                        <span className="text-green-600 font-semibold">{property.availability}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Lease Term</span>
                                        <span className="font-semibold">{property.leaseTerm}</span>
                                    </div>
                                </div>

                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Pets</span>
                                        <span className="text-gray-700">{property.petsAllowed}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Smoking</span>
                                        <span className="text-gray-700">{property.smoking}</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <button 
                                        onClick={handleContactAgent}
                                        className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <FaPhone /> Contact Agent
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Payment Modal */}
            {showModal && (
                <div className="fixed inset-0 flex items-center justify-center z-50 p-4 bg-gradient-to-br from-white/60 via-blue-100/60 to-blue-200/60 backdrop-blur-2xl">
                    <div className="bg-white/70 backdrop-blur-xl rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto border border-gray-200 shadow-2xl ring-1 ring-blue-200/40">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-900">
                                    {paymentConfirmed ? 'Agent Contact Details' : 'Viewing Fee Required'}
                                </h2>
                                <button 
                                    onClick={closeModal}
                                    className="text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <FaTimes size={24} />
                                </button>
                            </div>

                            {!paymentConfirmed ? (
                                <div>
                                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                                        <div className="flex items-center gap-3 mb-3">
                                           
                                            <h3 className="font-semibold text-blue-900">Viewing Fee</h3>
                                        </div>
                                        <p className="text-blue-800 text-sm">
                                            A one-time viewing fee of <span className="font-bold">Ksh. 2,500</span> is required to access agent contact details and schedule property viewings.
                                        </p>
                                    </div>

                                    <div className="space-y-4 mb-6">
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Viewing Fee</span>
                                            <span className="font-semibold">Ksh. 2,500.00</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-gray-600">Processing Fee</span>
                                            <span className="font-semibold">Ksh. 250.00</span>
                                        </div>
                                        <div className="border-t pt-2 flex justify-between">
                                            <span className="font-semibold">Total</span>
                                            <span className="font-bold text-lg text-blue-600">Ksh. 2,750.00</span>
                                        </div>
                                    </div>

                                  

                                    <div className="space-y-3">
                                        <button 
                                            onClick={handlePaymentConfirm}
                                            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                                        >
                                            Pay Ksh. 2,750.00
                                        </button>
                                        <button 
                                            onClick={closeModal}
                                            className="w-full bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-300 transition-colors"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div>
                                    <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
                                        <div className="flex items-center gap-3">
                                            <FaCheck className="text-green-600 text-xl" />
                                            <span className="text-green-800 font-semibold">Payment Successful!</span>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="bg-gray-50/90 rounded-lg p-4">
                                            <h4 className="font-semibold text-gray-900 mb-3">Agent Contact Details</h4>
                                            <div className="space-y-3">
                                                <div>
                                                    <p className="font-semibold text-gray-900">{property.contact.agent}</p>
                                                    <p className="text-sm text-gray-600">Property Agent</p>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <FaPhone className="text-blue-600" />
                                                    <span className="text-gray-700">{property.contact.phone}</span>
                                                </div>
                                                <div className="flex items-center gap-3">
                                                    <FaEnvelope className="text-blue-600" />
                                                    <span className="text-gray-700">{property.contact.email}</span>
                                                </div>
                                                <div className="pt-2 border-t border-gray-200">
                                                    <p className="text-sm text-gray-600">{property.contact.available}</p>
                                                </div>
                                            </div>
                                        </div>

                                        <button 
                                            onClick={closeModal}
                                            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                                        >
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}