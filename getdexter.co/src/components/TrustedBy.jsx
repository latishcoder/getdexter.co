import React from "react";

import dekarbo from "../assets/dekabro.png"
import dance from "../assets/dance.png";
import siglo from "../assets/siglo.png";
import glovo from "../assets/Glovo.jpg";
import smalt from "../assets/smalt.png";
import bird from "../assets/bird.jpg"

const logos = [dekarbo, dance, siglo, glovo, smalt, bird];

const TrustedBy = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-24 text-center">
        
        <p className="text-gray-600 mb-12">Trusted by</p>

        <div className="flex flex-wrap justify-center items-center gap-x-16 gap-y-10">
          {logos.map((src, idx) => (
            <img
              key={idx}
              src={src}
              alt="Customer logo"
              className="h-8 md:h-10 opacity-70 hover:opacity-100 transition"
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default TrustedBy;
