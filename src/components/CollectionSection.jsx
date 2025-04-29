import React from "react";
import { RiDivideLine } from "react-icons/ri";
import { GiDiamondHard } from "react-icons/gi";

export default function CollectionSection() {
  const collections = [
    {
      id: 1,
      name: "Rings",
      image: "https://i.ibb.co.com/fz44y5SC/d48a399511368ed1e4a10f4cd88d8a63591dcd03.jpg",
    },
    {
      id: 2,
      name: "Earings",
      image: "https://i.ibb.co.com/XrwPqwJk/565318ff1b8e1d1b14152413ae6390d4ee86ade8.jpg",
    },
    {
      id: 3,
      name: "Necklace",
      image: "https://i.ibb.co.com/P7BrSdN/87603519f94bf0e15ccf4e7b06f17a1a673ab6ed.jpg",
    },
    {
      id: 4,
      name: "Bracelets",
      image: "https://i.ibb.co.com/6RRG3sdY/06490990081be1740160b71bd6afcdf846ffbc20.jpg",
    },
  ];

  return (
    <div
      className="w-11/12 mx-auto py-20"
      style={{ background: "linear-gradient(to right, #312F30, #4E433E)" }}
    >
      <div className="container mx-auto px-4">
        {/* Section Header with Diamond Icon */}
        <div className="flex flex-col items-center justify-center mb-16">
          <div className="flex items-center w-full max-w-md justify-center mb-6">
            <div className="h-px bg-gray-500 flex-grow"></div>
            <div className="mx-4 text-white">
              <GiDiamondHard size={24} />
            </div>
            <div className="h-px bg-gray-500 flex-grow"></div>
          </div>

          <h2 className="text-white text-5xl md:text-6xl font-serif mb-4 text-center">
            Collection
          </h2>
          <p className="text-gray-300 text-lg text-center">
            Find all the jewellery you will need here.
          </p>
        </div>

        {/* Collection Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {collections.map((collection) => (
            <div
              key={collection.id}
              className="relative overflow-hidden group cursor-pointer"
            >
              <img
                src={collection.image}
                alt={collection.name}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-black   opacity-40 flex items-center justify-center">
                <h3 className="text-white text-2xl font-medium">
                  {collection.name}
                </h3>
              </div>
              <div className="absolute inset-0  bg-black opacity-40 group-hover:bg-opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <h3 className="text-white text-2xl font-medium">
                  {collection.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
