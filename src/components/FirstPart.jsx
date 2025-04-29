import React from "react";
import firstImage from "../assets/fistpartone.jpg";
import secondImage from "../assets/fistparttwo.jpg";
const FirstPart = () => {
  return (
    <div
      className="w-11/12 mx-auto py-16"
      
    >
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left Collection - Diamond's Haven */}
          <div className="w-full lg:w-1/2 flex flex-col md:flex-row items-start gap-9">
            <div className="relative w-full md:w-auto flex-shrink-0">
              <div className="absolute -inset-1 border border-amber-500 translate-x-3 -translate-y-3"></div>
              <img
                src={firstImage}
                alt="Diamond earrings"
                className="w-64 h-52 object-cover relative"
              />
            </div>

            <div className="mt-8 ">
              <h3 className="text-white text-3xl font-serif mb-3">
                Diamond's Haven
              </h3>
              <p className="text-gray-300 mb-6 text-sm max-w-xs">
                Mesmerising jewellery collection that encapsulates the essence
                of timeless elegance & sophistication
              </p>
              <button className="bg-gray-100  border-white rounded-tr-2xl rounded-bl-2xl  text-gray-900 px-6 py-2 text-sm hover:bg-white transition duration-300">
                VIEW DETAILS
              </button>
            </div>
          </div>

          {/* Right Collection - Silver Wolf */}
          <div className="w-full lg:w-1/2 flex flex-col md:flex-row items-start gap-9 mt-12 lg:mt-0">
            <div className="relative w-full md:w-auto flex-shrink-0">
              <div className="absolute -inset-1 border border-amber-500 translate-x-3 -translate-y-3"></div>
              <img
                src={secondImage}
                alt="Silver rings on hand"
                className="w-64 h-52 object-cover relative"
              />
            </div>

            <div className="mt-8 ">
              <h3 className="text-white text-3xl font-serif mb-3">
                Silver Wolf
              </h3>
              <p className="text-gray-300 mb-6 text-sm max-w-xs">
                Enchanting jewellery collection that echoes the untamed spirit
                of the wild.
              </p>
              <button className="bg-gray-100  border-white rounded-tr-2xl rounded-bl-2xl  text-gray-900 px-6 py-2 text-sm hover:bg-white transition duration-300">
                VIEW DETAILS
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FirstPart;
