import React from "react";
import bellaImg from "../assets/bella-headshot.png";
import catImg from "../assets/cat-headshot.png";
import vincentImg from "../assets/vincent-headshot.png";

const team = [
  {
    name: "Bella Wu",
    role: "CEO",
    image: bellaImg, // replace with real path
    linkedin: "#",
  },
  {
    name: "Caterina Kiehnhof",
    role: "COO",
    image: catImg,
    linkedin: "#",
  },
  {
    name: "Vincent Garrigues",
    role: "CTO",
    image: vincentImg,
    linkedin: "#",
  },
];

const TeamSection = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-28">

        {/* Title */}
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          Meet the team
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {team.map((member, idx) => (
            <div key={idx}>
              
              {/* Image Card */}
              <div className="rounded-3xl overflow-hidden mb-6">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-[420px] object-cover"
                />
              </div>

              {/* Info */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    {member.name}
                  </h3>
                  <p className="text-gray-600">
                    {member.role}
                  </p>
                </div>

                {/* LinkedIn */}
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:text-blue-700"
                  aria-label={`${member.name} LinkedIn`}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="w-7 h-7"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.047c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 110-4.123 2.062 2.062 0 010 4.123zM6.814 20.452H3.861V9h2.953v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.727v20.545C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.273V1.727C24 .774 23.2 0 22.222 0z" />
                  </svg>
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TeamSection;
