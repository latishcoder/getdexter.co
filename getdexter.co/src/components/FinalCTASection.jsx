import React from "react";

const FinalCTASection = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-28">
        
        <div className="bg-[#6B1F0E] rounded-3xl px-10 py-16 md:px-20 md:py-20 relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* LEFT CONTENT */}
            <div>
              <h2 className="text-4xl md:text-5xl font-semibold text-white mb-6 leading-tight">
                Automate your <br /> S2P today
              </h2>

              <p className="text-white/90 text-lg mb-8 max-w-xl">
                Dexter's AI goes beyond rigid workflows and adapts to the unexpected.
                Just like a teammate in the real world.
              </p>

              <button className="bg-white text-black px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition">
                BOOK A DEMO
              </button>
            </div>

            {/* RIGHT ICON */}
            <div className="relative flex justify-center md:justify-end">
              <div className="w-48 h-48 md:w-64 md:h-64 text-orange-500">
                <DexterIcon />
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

/* Simple Abstract Dexter Icon (SVG) */
const DexterIcon = () => (
  <svg
    viewBox="0 0 200 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-full h-full"
  >
    <path
      d="M120 20L170 70L120 120"
      stroke="currentColor"
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M120 120L170 170"
      stroke="currentColor"
      strokeWidth="18"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="40" y="30" width="24" height="24" rx="6" fill="currentColor" />
    <rect x="40" y="78" width="24" height="24" rx="6" fill="currentColor" />
    <rect x="40" y="126" width="24" height="24" rx="6" fill="currentColor" />
  </svg>
);

export default FinalCTASection;
