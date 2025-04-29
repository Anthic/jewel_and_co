import React, { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";




const Slider = () => {
  const products = [
    {
      id: 1,
      name: "Gold Ring",
      price: 30000,
      originalPrice: 40000,
      image: "https://i.ibb.co.com/m58gh3Hv/fa1f95f4fe4fa3cdfcd159aea0ac6b36043384f7.png",
      tag: "New",
    },
    {
      id: 2,
      name: "Diamond Studs",
      price: 85500,
      originalPrice: 96000,
      image: "https://i.ibb.co.com/9kh2f8NM/47adb30e1beb41c0aa6273204f0c2db01c94f049.png",
      tag: "10% OFF",
    },
    {
      id: 3,
      name: "Heart Bracelet",
      price: 220000,
      originalPrice: null,
      image: "https://i.ibb.co.com/3YrD081D/9e418b763469983cd8c4277f26e2907a8ff391c6.png",
      tag: "",
    },
    {
      id: 4,
      name: "Gold Rose Earrings",
      price: 26000,
      originalPrice: 30000,
      image: "https://i.ibb.co.com/wFfSgYb8/3b5c66167367f12fca4043a2fec47685d5072746.png",
      tag: "New",
    },
    {
      id: 5,
      name: "Diamond Necklace",
      price: 120000,
      originalPrice: 150000,
      image: "https://i.ibb.co.com/wFfSgYb8/3b5c66167367f12fca4043a2fec47685d5072746.png",
      tag: "New",
    },
  ];
  const formatPrice = (price) => {
    return `₹${price.toLocaleString("en-IN")}`;
  };
  const navigationPrevRef = useRef(null);
  const navigationNextRef = useRef(null);
  return (
    <div className="w-full py-16" >
      <div className="container mx-auto px-4">
        {/* Header with diamond icon */}
        <div className="flex items-center justify-center mb-12">
          <div className="h-px bg-gray-500 w-32"></div>
          <div className="mx-4">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L22 12L12 22L2 12L12 2Z"
                stroke="white"
                fill="#E6B188"
                strokeWidth="1"
              />
            </svg>
          </div>
          <div className="h-px bg-gray-500 w-32"></div>
        </div>

        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-light text-white font-serif mb-3">
            Our Best Feature
          </h2>
          <p className="text-gray-300">
            The most finest jewellery you could find.
          </p>
        </div>

        {/* Swiper Carousel */}
        <div className="relative">
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            navigation={{
              prevEl: navigationPrevRef.current,
              nextEl: navigationNextRef.current,
            }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = navigationPrevRef.current;
              swiper.params.navigation.nextEl = navigationNextRef.current;
            }}
            breakpoints={{
              640: {
                slidesPerView: 2,
              },
              768: {
                slidesPerView: 3,
              },
              1024: {
                slidesPerView: 4,
              },
            }}
            className="pb-12"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="bg-[#4D433E] rounded overflow-hidden">
                  {/* Product Tag */}
                  {product.tag && (
                    <div className="absolute top-3 left-3 z-10">
                      <span className="bg-stone-600 text-white px-3 py-1 rounded-full text-xs">
                        {product.tag}
                      </span>
                    </div>
                  )}

                  {/* Product Image */}
                  <div className="h-64 relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="p-4 bg-stone-800">
                    <h3 className="text-white text-xl font-medium mb-2">
                      {product.name}
                    </h3>
                    <div className="flex items-center">
                      <span className="text-white font-semibold">
                        {formatPrice(product.price)}
                      </span>
                      {product.originalPrice && (
                        <span className="text-gray-400 line-through ml-2 text-sm">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Buttons */}
          <div className="flex absolute right-0 -top-24 space-x-2">
            <button
              ref={navigationPrevRef}
              className="w-10 h-10 flex items-center justify-center rounded bg-stone-800 text-white hover:bg-stone-700 transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              ref={navigationNextRef}
              className="w-10 h-10 flex items-center justify-center rounded bg-amber-600"
              style={{ backgroundColor: "#E6B188" }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slider;
