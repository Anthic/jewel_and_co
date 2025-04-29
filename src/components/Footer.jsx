import React from "react";
import {
  FaTwitter,
  FaFacebook,
  FaLinkedin,
  FaPinterest,
  FaYoutube,
  FaArrowRight,
} from "react-icons/fa";

export default function Footer() {
  // Collection links data
  const collectionLinks = [
    { title: "Diamond Rings", url: "#" },
    { title: "Gold Necklace", url: "#" },
    { title: "Silver Bracelets", url: "#" },
    { title: "Silver Studs", url: "#" },
    { title: "Couple Bracelets", url: "#" },
    { title: "Gold Rings", url: "#" },
    { title: "Couple Rings", url: "#" },
    { title: "Diamond Pendants", url: "#" },
  ];

  // Support links data
  const supportLinks = [
    { title: "FAQ's", url: "#" },
    { title: "Privacy Policy", url: "#" },
    { title: "Terms & Conditions", url: "#" },
  ];

  return (
    <footer
      className="w-full py-12 px-4 md:px-8"
      style={{ backgroundColor: "#2A2929" }}
    >
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* New Collection Column */}
          <div>
            <h3 className="text-white text-lg font-medium mb-6">
              New Collection
            </h3>
            <ul className="space-y-3">
              {collectionLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.url}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="text-white text-lg font-medium mb-6">Support</h3>
            <ul className="space-y-3">
              {supportLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.url}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Care Column */}
          <div>
            <h3 className="text-white text-lg font-medium mb-6">
              Customer Care
            </h3>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm">
                Timings: 10AM-6PM (Mon-Sat)
              </li>
              <li className="text-gray-400 text-sm">Call: +91 9538531818</li>
              <li className="text-gray-400 text-sm">
                Email: info@jewelandco.com
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="flex flex-col items-start lg:items-end">
            <div className="mb-8">
              <p className="text-gray-400 text-sm mb-2">Get in touch with us</p>
              <a
                href="/contact"
                className="text-white text-xl flex items-center border-b border-white pb-1"
              >
                Contact Us <FaArrowRight className="ml-2" />
              </a>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-col md:flex-row justify-between items-start md:items-center">
          {/* Social Media Icons */}
          <div className="flex space-x-6 mb-6 md:mb-0">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaTwitter size={18} />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaFacebook size={18} />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaPinterest size={18} />
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <FaYoutube size={18} />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-gray-400 text-sm">
            Copyright © 2020 All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
