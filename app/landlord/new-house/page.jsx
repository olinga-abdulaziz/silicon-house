import Link from "next/link";
import NavbarAgent from "../components/Navbar-Agent";

export default function NewHouse() {
  return (
    <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 min-h-screen ">
      <NavbarAgent />

      <div className="container mx-auto p-4 md:p-8 lg:p-12">
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-lg p-6 md:p-8">
          <header className="mb-6 flex justify-between items-center">
            <h1 className="text-3xl font-extrabold text-gray-900">Add New House</h1>
            <Link href="/landlord/dashboard">
              <button className="text-indigo-600 hover:text-indigo-800 transition-colors duration-200 font-semibold">
                &larr; Back to Houses
              </button>
            </Link>
          </header>

          <form className="space-y-6">
            {/* House Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                House Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="e.g., Spacious 3-Bedroom Apartment"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
              />
            </div>

            {/* Number of Rooms (now a dropdown) */}
            <div>
              <label htmlFor="rooms" className="block text-sm font-medium text-gray-700 mb-1">
                Number of Rooms
              </label>
              <select
                id="rooms"
                name="rooms"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
              >
                <option value="bedseater">Bedseater</option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
              </select>
            </div>

            {/* Monthly Rent */}
            <div>
              <label htmlFor="rent" className="block text-sm font-medium text-gray-700 mb-1">
                Monthly Rent (Ksh.)
              </label>
              <input
                type="number"
                id="rent"
                name="rent"
                placeholder="e.g., 4500"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
              />
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows="4"
                placeholder="Provide a detailed description of the house..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200"
              ></textarea>
            </div>
            
            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Submit House
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
