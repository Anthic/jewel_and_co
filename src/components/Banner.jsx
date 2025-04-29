import React from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";
import girlImage from "../assets/girl.jpg";
import sparkleImage from "../assets/star.png";

const Banner = () => {
  return (
    <div className="w-full" style={{ background: 'linear-gradient(to right, #312F30, #4E433E)' }}>
      <div className="flex flex-col md:flex-row w-full relative">
        {/* Left side with image and text overlay */}
        <div className="relative w-full md:w-1/2">
          <img 
            src={girlImage} 
            alt="Woman with elegant jewelry" 
            className="w-full h-auto md:w-full md:h-auto lg:w-[539px] lg:h-[654px] object-cover border-2 border-[#E6B188] rounded-tr-[150px] md:rounded-tr-[200px] lg:rounded-tr-[300px]"
          />
          
          {/* Text overlay positioned on the right side of the image on larger screens, below on mobile */}
          <div className="md:absolute relative px-4 py-8 md:py-0 md:px-0 md:top-[-8%] md:right-[-39%] md:bottom-0 flex flex-col justify-center">
            <h1 className="text-white font-serif">
              <span className="block text-4xl md:text-5xl lg:text-7xl font-light leading-tight">Simple &</span>
              <span className="block text-4xl md:text-5xl lg:text-7xl font-light mt-2 leading-tight">Elegant</span>
            </h1>
            <p className="text-gray-300 mt-4 mb-8 text-base md:text-lg">
              Jewellery for the modern women
            </p>
            <button className="bg-white text-zinc-900 px-4 py-3 md:px-8 md:py-4 border-2 border-white rounded-tr-2xl rounded-bl-2xl md:rounded-tr-4xl md:rounded-bl-4xl text-sm font-medium tracking-wider w-fit hover:bg-gray-100 transition-colors">
              SHOP COLLECTION
            </button>
          </div>
        </div>
        
        {/* Right side with sparkle decoration */}
        <div className="w-full md:w-1/2 relative h-24 md:h-auto">
          {/* Sparkling star element */}
          <div className="absolute top-4 md:top-10 left-2/4 hidden md:block">
            <img src={sparkleImage} alt="Sparkling star" className="w-12 h-12 md:w-24 md:h-24 object-contain" />
          </div>
          
          {/* Social media sidebar - horizontal on mobile, vertical on desktop */}
          <div className="absolute right-0 md:right-8 top-1/2 transform -translate-y-1/2 flex flex-row md:flex-col gap-4 md:gap-10 w-full md:w-auto justify-center md:justify-start">
            <a href="#" style={{ color: '#E6B188' }} className="hover:opacity-80 transition-opacity">
              <FaFacebookF className="text-lg md:text-xl" />
            </a>
            <a href="#" style={{ color: '#E6B188' }} className="hover:opacity-80 transition-opacity">
              <FaLinkedinIn className="text-lg md:text-xl" />
            </a>
            <a href="#" style={{ color: '#E6B188' }} className="hover:opacity-80 transition-opacity">
              <FaInstagram className="text-lg md:text-xl" />
            </a>
            <a href="#" style={{ color: '#E6B188' }} className="hover:opacity-80 transition-opacity">
              <FaTwitter className="text-lg md:text-xl" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;