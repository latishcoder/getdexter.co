import React from "react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#F6ECE4]">
      <div className="max-w-7xl mx-auto px-6 py-12">

        {/* Top Row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          
          {/* Logo */}
          <div className="text-3xl font-bold text-orange-500 mb-4 md:mb-0">
            de<span className="font-light">x</span>ter
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-8 text-gray-800">
            <a href="#" className="hover:underline">Imprint</a>
            <a href="#" className="hover:underline">LinkedIn</a>
            <a href="#" className="hover:underline">Docs</a>
            <a href="#" className="hover:underline">Privacy</a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#E4D2C6] my-6" />

        {/* Bottom Row */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-sm text-gray-700">
          
          {/* Copyright */}
          <p>
            © 2026 Dexter Technologies GmbH. All rights reserved.
          </p>

          {/* Badges */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-lg">🇩🇪</span>
              <span>Built in Germany</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-lg">🇪🇺</span>
              <span>Hosted in Europe</span>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
