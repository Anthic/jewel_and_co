import React from "react";
import second2 from "../assets/Second3.jpg";
import second3 from "../assets/Second2 (2).jpg";
const SecondPart = () => {
  return (
    <div className="w-11/12 mx-auto">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Left Collection - Couple Paradise */}
          <div className="w-full lg:w-1/2 flex flex-col md:flex-row items-center gap-6">
            <div className="text-center md:text-left md:w-1/2">
              <h3 className="text-white text-3xl font-serif mb-3">
                Couple Paradise
              </h3>
              <p className="text-gray-300 mb-6 text-sm max-w-xs">
                Captivating jewellery collection that celebrates the eternal
                bond of love.
              </p>
              <button className="bg-gray-100 text-gray-900 px-6 py-2 text-sm  border-white rounded-tr-2xl rounded-bl-2xl hover:bg-white transition duration-300">
                VIEW DETAILS
              </button>
            </div>
            <div className="relative w-full md:w-auto flex-shrink-0">
              <div className="absolute -inset-1 border border-amber-500 translate-x-3 -translate-y-3"></div>
              <img
                src={second2}
                alt="Silver rings on hand"
                className="w-64 h-52 object-cover relative"
              />
            </div>
          </div>

          {/* Right Collection - Gold Lava */}
          <div className="w-full lg:w-1/2 flex flex-col md:flex-row items-center gap-6">
            <div className="text-center md:text-left md:w-1/2">
              <h3 className="text-white text-3xl font-serif mb-3">Gold Lava</h3>
              <p className="text-gray-300 mb-6 text-sm max-w-xs">
                Radiant jewellery collection that captures the essence of molten
                gold.
              </p>
              <button className="bg-gray-100 text-gray-900 px-6 py-2  border-white rounded-tr-2xl rounded-bl-2xl text-sm hover:bg-white transition duration-300">
                VIEW DETAILS
              </button>
            </div>
            <div className="relative w-full md:w-auto flex-shrink-0">
              <div className="absolute -inset-1 border border-amber-500 translate-x-3 -translate-y-3"></div>
              <img
                src={second3}
                alt="Silver rings on hand"
                className="w-64 h-52 object-cover relative"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SecondPart;
