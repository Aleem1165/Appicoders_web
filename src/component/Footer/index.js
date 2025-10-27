import React from "react";
import images from "../../utilities/images";

export default function Footer() {
  return (
    <footer className="bg-grey text-gray-300 pt-10 pb-6 px-6 md:px-16 lg:px-24">
      <div className="flex flex-col md:flex-row justify-between gap-10 border-b border-gray-600 pb-10">

        {/* Left Section - Logo & Contact */}
        <div className="flex flex-col gap-4 md:w-1/3">
          <img
            src={images.logoRed} // replace with your logo image
            alt="Appicoders Logo"
            className="w-40 object-contain"
          />
          <div>
            <h3 className="text-white font-semibold text-lg mb-2">Contact Us</h3>
            <p>Tel: +1 (800) 826-8018</p>
            <p>Email: info@appicoders.com</p>
          </div>
          <div className="flex gap-3 mt-3">
            <a href="#" className="hover:text-red transition">
              {/* <FaFacebookF /> */}
            </a>
            <a href="#" className="hover:text-red transition">
              {/* <FaTwitter /> */}
            </a>
            <a href="#" className="hover:text-red transition">
              {/* <FaLinkedinIn /> */}
            </a>
          </div>
        </div>

        {/* Middle Section - About */}
        <div className="md:w-1/3">
          <h3 className="text-white font-semibold text-lg mb-3">About</h3>
          <ul className="space-y-2">
            <li className="hover:text-red cursor-pointer transition">Home</li>
            <li className="hover:text-red cursor-pointer transition">About Us</li>
            <li className="hover:text-red cursor-pointer transition">Contact Us</li>
          </ul>
        </div>

        {/* Right Section - Services */}
        <div className="md:w-1/3">
          <h3 className="text-white font-semibold text-lg mb-3">Appicoders Services</h3>
          <ul className="space-y-2">
            <li className="hover:text-red cursor-pointer transition">
              » iPhone Application Development
            </li>
            <li className="hover:text-red cursor-pointer transition">
              » Android Application Development
            </li>
            <li className="hover:text-red cursor-pointer transition">
              » Enterprise App Development
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="text-center text-gray-400 text-sm mt-6">
        © 2025 APPICODERS. ALL RIGHTS RESERVED.
      </div>
    </footer>
  );
}
