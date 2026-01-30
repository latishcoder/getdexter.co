import React from "react";

const DexterHero = () => {
  return (
    <section className="w-full bg-[#F6ECE4] min-h-screen flex flex-col items-center">
      
      {/* ================= PILL NAVBAR ================= */}
      <div className="w-full flex justify-center pt-8">
        <div className="bg-[#F3E6DD] border border-[#E7D6CB] rounded-full px-8 py-3 flex items-center gap-10 shadow-sm">
          
          {/* Logo */}
          <div className="text-2xl font-bold text-orange-500">
            de<span className="font-light">x</span>ter
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-gray-800 font-medium">
            <a href="#" className="hover:opacity-70">Product</a>
            <a href="#" className="hover:opacity-70">Customers</a>
            <a href="#" className="hover:opacity-70">About Us</a>
          </nav>

          {/* Language + CTA */}
          <div className="flex items-center gap-6">
            <span className="text-sm font-semibold">EN / DE</span>
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-full font-semibold transition">
              BOOK A DEMO
            </button>
          </div>
        </div>
      </div>

      {/* ================= HERO CONTENT ================= */}
      <div className="flex-1 flex flex-col items-center justify-center text-center px-6 max-w-4xl">
        
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-8">
          AI-powered <br />
          Source-to-Pay
        </h1>

        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-10">
          The AI-native S2P platform built in Europe. AI agents automate intake,
          sourcing, contracts, due diligence, and 3-way match.
        </p>

        {/* Primary CTA */}
        <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-md font-semibold mb-8 transition">
          BOOK A DEMO
        </button>

        {/* YC Badge */}
        <div className="flex items-center gap-3 text-gray-700 text-sm">
          <span>Backed by</span>
          <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-1 shadow-sm">
            <div className="bg-orange-500 text-white font-bold px-2 rounded-sm">
              Y
            </div>
            <span className="font-semibold">Combinator</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default DexterHero;
