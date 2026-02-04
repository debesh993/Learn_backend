import heroVideo from '../assets/vedio.mp4';
import { FaEnvelope, FaFileAlt } from "react-icons/fa";
import { FaUserCircle } from "react-icons/fa";
import { GiFamilyTree } from "react-icons/gi";
import { HiOutlineFolder } from "react-icons/hi";
import { MdLogin } from "react-icons/md";

const HeroSection = () => {
  return (
    <>
      {/* Hero Section with Video */}
      <section className="relative w-full h-screen overflow-hidden">

        {/* Background video */}
        <video
          className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
          src={heroVideo}
          autoPlay
          loop
          muted
          playsInline
        />

        {/* Dark overlay for readability */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/40 pointer-events-none"></div>

        {/* Hero content */}
        <div className="relative z-10 flex flex-col justify-center items-center text-center h-full px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
            Live. Learn. Lead.
          </h1>

          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white mb-8 max-w-2xl">
            Shaping Leaders Since 1882
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex items-center justify-center gap-2 bg-red-700 text-white px-6 py-3 rounded-md hover:bg-gray-200 hover:text-gray-950 transition duration-300 w-full sm:w-auto">
              <FaFileAlt /> Explore Admissions
            </button>

            <button className="flex items-center justify-center gap-2 border border-white text-white px-6 py-3 rounded-md hover:bg-white hover:text-gray-950 transition duration-300 w-full sm:w-auto">
              <FaEnvelope /> Enquire Now
            </button>
          </div>
        </div>

        {/* Content under video */}
        <div className="w-full flex justify-center absolute bottom-0 z-20">

          {/* Parent's Login */}
          <div className="flex items-center gap-3 text-white px-4 py-3 rounded-md transition-all duration-300 cursor-pointer
            hover:bg-gradient-to-b hover:from-red-400 hover:to-red-700">
            <FaUserCircle className="text-2xl" />
            <span className="text-sm font-medium">Parent's Login</span>
          </div>

          <span className="w-[1.5px] h-8 md:h-10 bg-black"></span>

          {/* Old Dalian Association */}
          <div className="flex items-center gap-3 text-white px-4 py-3 rounded-md transition-all duration-300 cursor-pointer
            hover:bg-gradient-to-b hover:from-red-400 hover:to-red-700">
            <GiFamilyTree className="text-2xl" />
            <span className="text-sm font-medium">Old Dalian Association</span>
          </div>

          <span className="w-[1.5px] h-8 md:h-10 bg-black"></span>

          {/* The Daly Prophet */}
          <div className="flex items-center gap-3 text-white px-4 py-3 rounded-md transition-all duration-300 cursor-pointer
            hover:bg-gradient-to-b hover:from-red-400 hover:to-red-700">
            <HiOutlineFolder className="text-2xl" />
            <span className="text-sm font-medium">The Daly Prophet</span>
          </div>

          <span className="w-[1.5px] h-8 md:h-10 bg-black"></span>

          {/* Student Login */}
          <div className="flex items-center gap-3 text-white px-4 py-3  rounded-md transition-all duration-300 cursor-pointer
            hover:bg-gradient-to-b hover:from-red-300 hover:to-red-500">
            <MdLogin className="text-2xl" />
            <span className="text-sm font-medium">Student Login</span>
          </div>

        </div>
      </section>
    </>
  );
};

export default HeroSection;
