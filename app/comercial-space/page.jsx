'use client';
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function CommercialSpaceComingSoon() {
  return (
    <div className='bg-gradient-to-br from-blue-700 via-purple-700 to-pink-500'>
      <Navbar />
      <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-700 via-purple-700 to-pink-500">
      <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-10 flex flex-col items-center max-w-lg mx-auto animate-[fadeIn_0.8s_ease-out_forwards]">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
          Commercial Spaces
        </h1>
        <p className="text-lg md:text-xl text-white/80 mb-6 text-center">
          We're working hard to bring you the best commercial spaces for rent and lease.
        </p>
        <div className="flex items-center gap-2 mb-8">
          <span className="inline-block w-3 h-3 bg-pink-400 rounded-full animate-pulse"></span>
          <span className="text-white/70 font-semibold">Coming Soon</span>
        </div>
        <Link
          href="/"
          className="inline-block bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold shadow-lg hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200"
        >
          Back to Home
        </Link>
      </div>
    </main>
    </div>
  );
}