import Image from "next/image";
import LandingPage from "./components/LandingPage";
import Navbar from "./components/Navbar";

export default function Home() {
  return (
    <div className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
      <Navbar />
      <LandingPage />
    </div>
  );
}
