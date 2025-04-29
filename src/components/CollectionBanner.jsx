import { useState } from 'react';
import { Heart } from 'lucide-react';
import one from "../assets/one.jpg"
import two from "../assets/two.jpg"
import three from "../assets/three.jpg"
import four from "../assets/four.jpg"
const CollectionBanner = () => {
    const [isWishListed, setIsWishListed] = useState(false);
    return (
        <div className= "min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 relative">
          {/* Left Section - Main Product Images */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden border border-amber-700/20 bg-zinc-900">
              <div className="grid grid-cols-1 gap-4">
                <div className="relative">
                  <img 
                    src={one} 
                    alt="Gold Cuff Necklace and Bracelet" 
                    className="w-full object-cover"
                  />
                  <div className="absolute bottom-6 left-6 bg-white/90 rounded-full px-3 py-1 text-xs flex items-center gap-1">
                    <div className="w-2 h-2 bg-white rounded-full border border-amber-500"></div>
                    <span className="font-medium text-zinc-900">Gold Cuff Necklace</span>
                    <span className="text-zinc-600">₹ 40,000</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Right Section - Product Info */}
          <div className="flex flex-col justify-center">
            <h1 className="text-5xl md:text-6xl font-serif text-white mb-4">The Cuffs</h1>
            
            <div className="flex items-center gap-2 mb-6">
              <span className="text-2xl font-light text-white">₹60,000</span>
              <span className="text-xl font-light text-amber-500/70 line-through">₹70,000</span>
            </div>
            
            <p className="text-zinc-300 mb-8">
              Introducing our stunning gold cuff jewellery, a timeless piece 
              that exudes elegance and sophistication. Crafted from high-quality gold, 
              this cuff features a sleek, minimalist design that effortlessly complements 
              any outfit. The smooth, polished surface and open-ended structure make it 
              easy to wear and adjust. Perfect for both casual and formal occasions, 
              this gold cuff is a versatile accessory that adds a touch of luxury 
              to your everyday style.
            </p>
            
            <div className="flex gap-4 mb-8">
              <button className="bg-white text-zinc-900 rounded-full px-8 py-3 font-medium hover:bg-amber-50 transition">
                SHOP COLLECTION
              </button>
              <button 
                className={`w-12 h-12 rounded-full flex items-center justify-center border ${isWishListed ? 'bg-amber-500/10 border-amber-500' : 'border-zinc-700 bg-transparent'}`}
                onClick={() => setIsWishListed(!isWishListed)}
              >
                <Heart 
                  fill={isWishListed ? "#d97706" : "none"} 
                  color={isWishListed ? "#d97706" : "white"} 
                  size={20}
                />
              </button>
            </div>
            
            {/* Thumbnail gallery */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl overflow-hidden border border-amber-700/20">
                <img 
                  src={two} 
                  alt="Gold necklace closeup" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-amber-700/20">
                <img 
                  src={three}
                  alt="Gold chain bracelet" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-xl overflow-hidden border border-amber-700/20">
                <img 
                  src={four}
                  alt="Gold bracelet on wrist" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          
          {/* Decorative Line Elements */}
          <div className="absolute top-0 right-1/2 w-px h-64 bg-amber-700/20"></div>
          <div className="absolute top-0 left-1/4 w-px h-32 bg-amber-700/20"></div>
          <div className="absolute top-0 right-1/4 w-px h-48 bg-amber-700/20"></div>
          <div className="absolute top-0 w-full h-px bg-amber-700/20"></div>
        </div>
      </div>
    );
};

export default CollectionBanner;