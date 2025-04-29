import React, { useState } from "react";

import {
  FiUser,
  FiHelpCircle,
  FiLogIn,
  FiUserPlus,
  FiShoppingCart,
  FiHeart,
  FiPhone,
  FiMenu,
  FiX
} from "react-icons/fi";
import { RiVipDiamondLine } from "react-icons/ri";
import { NavLink } from "react-router";

const NavBar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Active link style
  const activeStyle = {
    borderBottom: "2px solid #FFF4E9"
  };

  return (
    <nav
      className="w-full py-3 relative"
      style={{ background: 'linear-gradient(to right, #312F30, #4E433E)' }}
    >
      <div className="w-11/12 mx-auto px-4 flex items-center justify-between h-16 text-[#FFF4E9]">
        {/* Mobile Menu Button - Only visible on small screens */}
        <button 
          className="lg:hidden text-[#FFF4E9] focus:outline-none"
          onClick={toggleMenu}
        >
          {isMenuOpen ? (
            <FiX className="text-2xl" />
          ) : (
            <FiMenu className="text-2xl" />
          )}
        </button>

       


        {/* Desktop Navigation - Hidden on mobile */}
        <div className="hidden lg:flex items-center justify-between flex-1">
          {/* Left side navigation */}
          <div className="flex items-center space-x-6">
            <NavLink 
              to="/" 
              className="flex items-center space-x-1 text-sm hover:text-white transition-colors"
              style={({ isActive }) => isActive ? activeStyle : undefined}
            >
              <FiUser className="text-lg" />
              <span className="text-[#FFF4E9]">My Account</span>
            </NavLink>

            <NavLink 
              to="/" 
              className="flex items-center space-x-1 text-sm hover:text-white transition-colors"
              style={({ isActive }) => isActive ? activeStyle : undefined}
            >
              <FiHelpCircle className="text-lg" />
              <span className="text-[#FFF4E9]">Support</span>
            </NavLink>

            <NavLink 
              to="/" 
              className="flex items-center space-x-1 text-sm hover:text-white transition-colors"
              style={({ isActive }) => isActive ? activeStyle : undefined}
            >
              <FiUserPlus className="text-lg" />
              <span className="text-[#FFF4E9]">Signup</span>
            </NavLink>

            <NavLink 
              to="/" 
              className="flex items-center space-x-1 text-sm hover:text-white transition-colors"
              style={({ isActive }) => isActive ? activeStyle : undefined}
            >
              <FiLogIn className="text-lg" />
              <span className="text-[#FFF4E9]">Login</span>
            </NavLink>
          </div>
           {/* Brand logo - Center on mobile, center on desktop */}
          <div className="text-center absolute left-1/2 transform -translate-x-1/2 lg:static lg:translate-x-0">
          <h1 className="text-2xl font-serif tracking-wider text-[#FFF4E9]">
            Jewel & Co.
          </h1>
        </div>
          {/* Right side navigation */}
          <div className="flex items-center space-x-6">
            <NavLink 
              to="/collection" 
              className="flex items-center space-x-1 text-sm hover:text-white transition-colors"
              style={({ isActive }) => isActive ? activeStyle : undefined}
            >
              <RiVipDiamondLine className="text-lg" />
              <span className="text-[#FFF4E9]">Collection</span>
            </NavLink>

            <NavLink 
              to="/" 
              className="flex items-center space-x-1 text-sm hover:text-white transition-colors"
              style={({ isActive }) => isActive ? activeStyle : undefined}
            >
              <FiHeart className="text-lg" />
              <span className="text-[#FFF4E9]">Wishlist</span>
            </NavLink>

            <NavLink 
              to="/" 
              className="flex items-center space-x-1 text-sm hover:text-white transition-colors"
              style={({ isActive }) => isActive ? activeStyle : undefined}
            >
              <FiShoppingCart className="text-lg" />
              <span className="text-[#FFF4E9]">Cart</span>
            </NavLink>

            <NavLink 
              to="/" 
              className="flex items-center space-x-1 text-sm hover:text-white transition-colors"
              style={({ isActive }) => isActive ? activeStyle : undefined}
            >
              <FiPhone className="text-lg" />
              <span className="text-[#FFF4E9]">Contact</span>
            </NavLink>
          </div>
        </div>

        {/* Mobile Icons - Only show a couple key icons on mobile */}
        <div className="flex items-center space-x-4 lg:hidden">
          <NavLink to="/" className="text-[#FFF4E9]">
            <FiHeart className="text-xl" />
          </NavLink>
          <NavLink to="/" className="text-[#FFF4E9]">
            <FiShoppingCart className="text-xl" />
          </NavLink>
        </div>
      </div>

      {/* Mobile Menu - Full screen dropdown when menu is open */}
      {isMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 bg-gradient-to-r from-[#312F30] to-[#4E433E] z-50 py-4 shadow-lg">
          <div className="flex flex-col space-y-4 px-6">
            <NavLink 
              to="/account" 
              className="flex items-center space-x-3 py-2 text-[#FFF4E9]"
              onClick={() => setIsMenuOpen(false)}
            >
              <FiUser className="text-lg" />
              <span>My Account</span>
            </NavLink>
            
            <NavLink 
              to="/support" 
              className="flex items-center space-x-3 py-2 text-[#FFF4E9]"
              onClick={() => setIsMenuOpen(false)}
            >
              <FiHelpCircle className="text-lg" />
              <span>Support</span>
            </NavLink>
            
            <NavLink 
              to="/signup" 
              className="flex items-center space-x-3 py-2 text-[#FFF4E9]"
              onClick={() => setIsMenuOpen(false)}
            >
              <FiUserPlus className="text-lg" />
              <span>Signup</span>
            </NavLink>
            
            <NavLink 
              to="/login" 
              className="flex items-center space-x-3 py-2 text-[#FFF4E9]"
              onClick={() => setIsMenuOpen(false)}
            >
              <FiLogIn className="text-lg" />
              <span>Login</span>
            </NavLink>
            
            <NavLink 
              to="/collection" 
              className="flex items-center space-x-3 py-2 text-[#FFF4E9]"
              onClick={() => setIsMenuOpen(false)}
            >
              <RiVipDiamondLine className="text-lg" />
              <span>Collection</span>
            </NavLink>
            
            <NavLink 
              to="/wishlist" 
              className="flex items-center space-x-3 py-2 text-[#FFF4E9]"
              onClick={() => setIsMenuOpen(false)}
            >
              <FiHeart className="text-lg" />
              <span>Wishlist</span>
            </NavLink>
            
            <NavLink 
              to="/cart" 
              className="flex items-center space-x-3 py-2 text-[#FFF4E9]"
              onClick={() => setIsMenuOpen(false)}
            >
              <FiShoppingCart className="text-lg" />
              <span>Cart</span>
            </NavLink>
            
            <NavLink 
              to="/contact" 
              className="flex items-center space-x-3 py-2 text-[#FFF4E9]"
              onClick={() => setIsMenuOpen(false)}
            >
              <FiPhone className="text-lg" />
              <span>Contact</span>
            </NavLink>
          </div>
        </div>
      )}
    </nav>
  );
};

export default NavBar;