import Link from "next/link";
import { FaBuilding, FaUserCircle } from "react-icons/fa";

export default function SignInPage() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500 p-4">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 border border-white/20 transition-all duration-300 hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)]">
        {/* Logo and Brand Name */}
        <div className="flex flex-col items-center mb-8 animate-[fadeIn_0.6s_ease-out_forwards]">
          <FaBuilding className="h-14 w-14 text-white mb-3" />
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Silicon House & Rentals
          </h1>
          <p className="mt-2 text-sm text-white/80">Welcome back! Sign in to continue</p>
        </div>

        <form className="space-y-6">
          {/* Email Input */}
          <div className="animate-[slideUp_0.6s_ease-out_forwards]">
            <label htmlFor="email" className="block text-sm font-medium text-white">
              Email Address
            </label>
            <div className="mt-1">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="block w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder:text-white/50 focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-200"
                placeholder="you@example.com"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="animate-[slideUp_0.6s_ease-out_forwards_0.1s]">
            <label htmlFor="password" className="block text-sm font-medium text-white">
              Password
            </label>
            <div className="mt-1">
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                className="block w-full px-4 py-3 bg-white/10 border border-white/30 rounded-lg text-white placeholder:text-white/50 focus:ring-2 focus:ring-white focus:border-transparent transition-all duration-200"
                placeholder="••••••••"
              />
            </div>
          </div>

          {/* Forgot Password Link */}
          <div className="flex justify-end animate-[slideUp_0.6s_ease-out_forwards_0.2s]">
            <Link
              href="/forgot-password"
              className="text-sm font-medium text-white/80 hover:text-white transition-colors duration-200"
            >
              Forgot your password?
            </Link>
          </div>

          {/* Sign In Button */}
          <div className="animate-[slideUp_0.6s_ease-out_forwards_0.3s]">
            <button
              type="submit"
              className="w-full flex items-center justify-center py-3 px-4 bg-white text-gray-900 rounded-lg font-bold text-sm hover:bg-gray-100 focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-transparent transition-all duration-200"
            >
              <FaUserCircle className="mr-2 h-5 w-5" />
              Sign In
            </button>
          </div>
        </form>

        {/* Sign Up Link */}
        <div className="mt-6 text-center text-sm animate-[slideUp_0.6s_ease-out_forwards_0.4s]">
          <p className="text-white/80">
            Don't have an account?{' '}
            <Link
              href="/signup"
              className="font-medium text-white hover:text-gray-100 transition-colors duration-200"
            >
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}