import React from "react";

const IntegrationsSection = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-28">
        
        {/* Container */}
        <div className="bg-[#F6ECE4] rounded-3xl py-24 px-6 text-center relative">
          
          {/* Title */}
          <h2 className="text-4xl font-bold text-gray-900 mb-20">
            Works with your key tools
          </h2>

          {/* Diagram Wrapper */}
          <div className="relative mx-auto w-[420px] h-[420px] md:w-[520px] md:h-[520px]">

            {/* Outer Circle */}
            <div className="absolute inset-0 rounded-full border border-[#E6D4C8]" />

            {/* Inner Circle */}
            <div className="absolute inset-[90px] rounded-full border border-[#E6D4C8]" />

            {/* Center Dexter */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-[#3B1208] text-orange-400 px-10 py-3 rounded-full font-semibold text-xl shadow">
                de<span className="font-light">x</span>ter
              </div>
            </div>

            {/* === LOGOS / NODES === */}

            {/* SAP */}
            <div className="absolute top-[90px] left-1/2 -translate-x-1/2">
              <div className="bg-white px-4 py-2 rounded-lg shadow text-blue-600 font-bold">
                SAP
              </div>
            </div>

            {/* Microsoft */}
            <div className="absolute top-[40px] left-[120px]">
              <div className="bg-white px-3 py-2 rounded-lg shadow text-gray-700 font-semibold">
                Microsoft
              </div>
            </div>

            {/* DATEV */}
            <div className="absolute top-[90px] right-[80px]">
              <div className="bg-white px-3 py-2 rounded-lg shadow text-green-600 font-semibold">
                DATEV
              </div>
            </div>

            {/* Odoo */}
            <div className="absolute right-[40px] top-1/2 -translate-y-1/2">
              <div className="bg-white px-3 py-2 rounded-lg shadow text-gray-700 font-semibold">
                odoo
              </div>
            </div>

            {/* Sage */}
            <div className="absolute bottom-[90px] right-[120px]">
              <div className="bg-white px-3 py-2 rounded-lg shadow text-green-500 font-semibold">
                Sage
              </div>
            </div>

            {/* Coupa */}
            <div className="absolute bottom-[60px] left-1/2 -translate-x-1/2">
              <div className="bg-white px-3 py-2 rounded-lg shadow text-blue-600 font-semibold">
                coupa
              </div>
            </div>

            {/* Lexware */}
            <div className="absolute left-[60px] top-1/2 -translate-y-1/2">
              <div className="bg-white px-3 py-2 rounded-lg shadow text-red-500 font-semibold">
                lexware
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;
