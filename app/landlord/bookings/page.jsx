'use client';

import React, { useState } from 'react';
import NavbarAgent from '../components/Navbar-Agent';

// Mock data for demonstration purposes
const initialBookings = [
  {
    id: 'b1',
    tenantName: 'Jane Doe',
    property: 'The Willow Creek Apartment',
    image: 'https://via.placeholder.com/150',
    checkIn: '2025-09-01',
    checkOut: '2025-09-05',
    status: 'Confirmed',
    paymentStatus: 'Paid in Full'
  },
  {
    id: 'b2',
    tenantName: 'John Smith',
    property: 'City View Studio',
    image: 'https://via.placeholder.com/150',
    checkIn: '2025-08-28',
    checkOut: '2025-09-02',
    status: 'Pending',
    paymentStatus: 'Pending Payment'
  },
  {
    id: 'b3',
    tenantName: 'Emily White',
    property: 'The Willow Creek Apartment',
    image: 'https://via.placeholder.com/150',
    checkIn: '2025-09-10',
    checkOut: '2025-09-15',
    status: 'Confirmed',
    paymentStatus: 'Paid in Full'
  },
];

// Helper component for the summary cards
const SummaryCard = ({ title, value }) => (
  <div className="bg-white p-6 rounded-lg shadow-md">
    <div className="text-gray-500 text-sm font-medium">{title}</div>
    <div className="text-4xl font-bold text-gray-800">{value}</div>
  </div>
);

// Helper component for an individual booking card
const BookingCard = ({ booking }) => {
  const statusClasses = {
    'Confirmed': 'bg-green-100 text-green-800',
    'Pending': 'bg-yellow-100 text-yellow-800',
    'Canceled': 'bg-red-100 text-red-800',
  }[booking.status] || 'bg-gray-100 text-gray-800';

  return (
    <div className="flex flex-col md:flex-row items-start md:items-center bg-white p-4 rounded-lg shadow-md space-x-0 md:space-x-4 space-y-4 md:space-y-0">
      <img src={booking.image} alt={booking.property} className="w-24 h-24 object-cover rounded-lg" />
      <div className="flex-grow">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-2">
          <h3 className="text-lg font-semibold text-gray-800">{booking.tenantName}</h3>
          <span className={`py-1 px-3 text-sm font-medium rounded-full ${statusClasses}`}>
            {booking.status}
          </span>
        </div>
        <p className="text-gray-600 font-medium">{booking.property}</p>
        <p className="text-gray-500 text-sm mt-1">
          <span className="font-semibold">{booking.checkIn}</span> to <span className="font-semibold">{booking.checkOut}</span>
        </p>
        <p className="text-gray-500 text-sm">{booking.paymentStatus}</p>
      </div>
      <div className="flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-2 w-full md:w-auto">
        <button className="bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300 transition-colors duration-200 w-full md:w-auto">
          View Details
        </button>
        {booking.status === 'Pending' && (
          <button className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600 transition-colors duration-200 w-full md:w-auto">
            Confirm
          </button>
        )}
      </div>
    </div>
  );
};

// Main Landlord Dashboard Page Component
const LandlordDashboard = () => {
  const [bookings, setBookings] = useState(initialBookings);
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter and search logic
  const filteredBookings = bookings.filter(booking => {
    const matchesStatus = filter === 'All' || booking.status === filter;
    const matchesSearch = booking.tenantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          booking.property.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className='bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500'>
        <NavbarAgent />
        <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 min-h-screen font-sans antialiased p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Hello, Landlord!</h1>
        
        </header>

        {/* Summary Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <SummaryCard title="Total Properties" value="5" />
          <SummaryCard title="Upcoming Bookings" value="3" />
          <SummaryCard title="Pending Requests" value="2" />
        </div>

        <main className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
          {/* Filter Panel */}
          <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Bookings</h2>
            <div className="mb-4">
              <input
                type="text"
                placeholder="Search by tenant or property..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="flex flex-col space-y-2">
              {['All', 'Confirmed', 'Pending'].map(option => (
                <button
                  key={option}
                  onClick={() => setFilter(option)}
                  className={`py-3 px-4 rounded-md text-sm font-medium transition-colors duration-200 ${
                    filter === option
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Booking List */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            {filteredBookings.length > 0 ? (
              filteredBookings.map(booking => (
                <BookingCard key={booking.id} booking={booking} />
              ))
            ) : (
              <div className="text-center p-8 bg-white rounded-lg shadow-md">
                <p className="text-gray-500 italic text-lg">
                  No bookings found. Try adjusting your filters.
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
    </div>
  );
};

export default LandlordDashboard;