import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube, FaPinterestP } from "react-icons/fa";

export const Footer = () => {
  return (
    <footer className="w-full bg-[#111] px-4 pt-12 pb-8 text-gray-400 sm:px-6 sm:pt-16">
      
      {/* Social Icons */}
      <div className="mb-8 flex flex-wrap justify-center gap-4 text-xl text-gray-300 sm:gap-6">
        <span className="grid size-10 place-items-center text-gray-500" aria-hidden="true"><FaFacebookF /></span>
        <span className="grid size-10 place-items-center text-gray-500" aria-hidden="true"><FaTwitter /></span>
        <span className="grid size-10 place-items-center text-gray-500" aria-hidden="true"><FaInstagram /></span>
        <span className="grid size-10 place-items-center text-gray-500" aria-hidden="true"><FaYoutube /></span>
        <span className="grid size-10 place-items-center text-gray-500" aria-hidden="true"><FaPinterestP /></span>
      </div>

      {/* Links */}
      <div className="mx-auto mb-10 grid max-w-6xl grid-cols-2 gap-x-4 gap-y-8 text-center text-sm md:grid-cols-4 md:gap-8">
        
        <div className="flex min-w-0 flex-col gap-3 break-words">
          <p className="text-white font-semibold">VYRA</p>
          <Link to="/about" className="hover:text-white">About Us</Link>
          <Link to="/about" className="hover:text-white">Our Story</Link>
          <span>Sustainability</span>
          <span>Press</span>
        </div>

        <div className="flex min-w-0 flex-col gap-3 break-words">
          <p className="text-white font-semibold">Help</p>
          <span>Customer Support</span>
          <span>Shipping</span>
          <span>Returns</span>
          <span>FAQs</span>
        </div>

        <div className="flex min-w-0 flex-col gap-3 break-words">
          <p className="text-white font-semibold">Careers</p>
          <span>Open Roles</span>
          <span>Internships</span>
          <span>Culture</span>
          <span>Apply</span>
        </div>

        <div id="contact" className="flex min-w-0 flex-col gap-3 break-words">
          <p className="text-white font-semibold">Contact</p>
          <p>Anoop Vikram</p>
          <a href="mailto:anoopvikram619@gmail.com" className="break-all transition hover:text-white">anoopvikram619@gmail.com</a>
          <a href="tel:+919497656794" className="transition hover:text-white">+91 9497656794</a>
        </div>

      </div>

      {/* Description */}
      <p className="mx-auto mb-8 max-w-3xl text-center text-sm leading-relaxed text-gray-400">
        VYRA creates premium streetwear designed for everyday expression.
        Built with quality fabrics, minimal design, and a bold mindset.
        All content on this site is the property of VYRA Wear Pvt Ltd.
      </p>

      {/* Brand */}
      <p className="text-center text-3xl font-black text-white tracking-wider mb-4">
        VYRA
      </p>

      <p className="text-center text-gray-500 text-sm">
        India | ₹ INR
      </p>

    </footer>
  );
};
