import Link from "next/link";
import { FaHome, FaBuilding, FaPhoneAlt } from "react-icons/fa";

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 py-20 relative overflow-hidden">
        <div className="relative z-10 max-w-4xl mx-auto animate-[fadeIn_0.6s_ease-out_forwards]">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white tracking-tight">
            Silicon House & Rentals
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
            Your trusted partner for modern property management and rental solutions. 
            Experience seamless, secure, and smart living with us.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-[slideUp_0.6s_ease-out_forwards_0.2s]">
            <Link
              href="/houses"
              className="inline-flex items-center gap-2 bg-white text-gray-900 font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200"
            >
              <FaHome className="h-5 w-5" /> Vacant Houses
            </Link>
            <Link
              href="/landloard/dashboard"
              className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-gray-900 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200"
            >
              <FaBuilding className="h-5 w-5" /> Agent Account
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Houses Section */}
      <section className="py-16 bg-transparent">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-white animate-[fadeIn_0.6s_ease-out_forwards]">
            Featured Houses
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {/* House Card 1 */}
            <div className="flex flex-col bg-white/10 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border border-white/20 transition-all duration-300 animate-[slideUp_0.6s_ease-out_forwards_0.1s] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Modern Apartment" className="h-48 w-full object-cover" />
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2 text-white">Modern 3-Bedroom Apartment</h3>
                <p className="text-white/80 mb-2">Kissi, Town</p>
                <p className="text-white font-bold mb-4">Ksh. 8000/mo</p>
                <Link href="/houses/1" className="mt-auto inline-block bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200">View Details</Link>
              </div>
            </div>
            {/* House Card 2 */}
            <div className="flex flex-col bg-white/10 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border border-white/20 transition-all duration-300 animate-[slideUp_0.6s_ease-out_forwards_0.2s] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1570129477492-45c003edd2be?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Luxury Villa" className="h-48 w-full object-cover" />
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2 text-white">Luxury 5-Bedroom Villa</h3>
                <p className="text-white/80 mb-2">Kissi, Town</p>
                <p className="text-white font-bold mb-4">Ksh. 5000/mo</p>
                <Link href="/houses/2" className="mt-auto inline-block bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200">View Details</Link>
              </div>
            </div>
            {/* House Card 3 */}
            <div className="flex flex-col bg-white/10 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border border-white/20 transition-all duration-300 animate-[slideUp_0.6s_ease-out_forwards_0.3s] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Cozy Studio" className="h-48 w-full object-cover" />
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2 text-white">Cozy Studio Apartment</h3>
                <p className="text-white/80 mb-2">Kisumu, Town</p>
                <p className="text-white font-bold mb-4">Ksh. 4000/mo</p>
                <Link href="/houses/3" className="mt-auto inline-block bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200">View Details</Link>
              </div>
            </div>
            {/* House Card 4 */}
            <div className="flex flex-col bg-white/10 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border border-white/20 transition-all duration-300 animate-[slideUp_0.6s_ease-out_forwards_0.4s] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Family House" className="h-48 w-full object-cover" />
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2 text-white">Spacious 4-Bedroom Family House</h3>
                <p className="text-white/80 mb-2">Kissi</p>
                <p className="text-white font-bold mb-4">Ksh. 8000/mo</p>
                <Link href="/houses/4" className="mt-auto inline-block bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200">View Details</Link>
              </div>
            </div>
            {/* House Card 5 */}
            <div className="flex flex-col bg-white/10 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border border-white/20 transition-all duration-300 animate-[slideUp_0.6s_ease-out_forwards_0.5s] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Penthouse" className="h-48 w-full object-cover" />
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2 text-white">Executive Penthouse Suite</h3>
                <p className="text-white/80 mb-2">Siaya, Town</p>
                <p className="text-white font-bold mb-4">Ksh. 3200/mo</p>
                <Link href="/houses/5" className="mt-auto inline-block bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200">View Details</Link>
              </div>
            </div>
            {/* House Card 6 */}
            <div className="flex flex-col bg-white/10 backdrop-blur-lg rounded-xl shadow-lg hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] border border-white/20 transition-all duration-300 animate-[slideUp_0.6s_ease-out_forwards_0.6s] overflow-hidden">
              <img src="https://images.unsplash.com/photo-1460518451285-97b6aa326961?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Townhouse" className="h-48 w-full object-cover" />
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-semibold mb-2 text-white">Elegant 3-Bedroom Townhouse</h3>
                <p className="text-white/80 mb-2">Kisii</p>
                <p className="text-white font-bold mb-4">Ksh. 4000/mo</p>
                <Link href="/houses/6" className="mt-auto inline-block bg-white text-gray-900 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200">View Details</Link>
              </div>
            </div>
          </div>
          {/* View All Button */}
          <div className="flex justify-center mt-10 animate-[slideUp_0.6s_ease-out_forwards_0.7s]">
            <Link href="/houses" className="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold shadow-lg hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200">
              View All Houses
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section id="contact" className="py-16 bg-white/10 backdrop-blur-lg text-white text-center">
        <div className="max-w-4xl mx-auto px-4 animate-[fadeIn_0.6s_ease-out_forwards]">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Simplify Your Property Management?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto leading-relaxed text-white/80">
            Contact Silicon House & Rentals today and discover how we can help you achieve stress-free property ownership and rental success.
          </p>
          <Link
            href="mailto:info@siliconhouse.com"
            className="inline-flex items-center gap-2 bg-white text-gray-900 font-semibold px-8 py-3 rounded-lg shadow-lg hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200 animate-[slideUp_0.6s_ease-out_forwards_0.2s]"
          >
            <FaPhoneAlt className="h-5 w-5" /> Contact Us
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-white/80 bg-white/10 backdrop-blur-lg border-t border-white/20">
        <div className="max-w-4xl mx-auto px-4 animate-[fadeIn_0.6s_ease-out_forwards]">
          <p>&copy; {new Date().getFullYear()} Silicon House & Rentals. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}