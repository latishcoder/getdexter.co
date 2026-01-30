import React from "react";

const testimonials = [
  {
    company: "BIRD",
    quote:
      "Dexter was super easy to roll out, the team works super quick, and now everything's in one place. No more jumping between tools to get work done.",
    name: "Dan Fleischbein",
    role: "Director of Ops at Bird",
  },
  {
    company: "dekarbo°",
    quote:
      "We didn't want to grow the ops team just to keep up. Dexter plugged into our existing ERP and let us scale without adding headcount. It's been a game changer.",
    name: "Sören Giesecke",
    role: "Managing Director of Dekarbo",
  },
  {
    company: "Glovo",
    quote:
      "The Dexter team are problem solvers. Since we started working with their AI-OCR tool, they have made many improvements, and our agents love it.",
    name: "Catarina Borges",
    role: "Fleet Operations at Glovo",
  },
  {
    company: "smalt",
    quote:
      "The Dexter team is great to work with — they are super collaborative — almost an extension of our team.",
    name: "Aleksandar Kal",
    role: "Head of Technology at Smalt",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-28">

        {/* Title */}
        <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
          What our customers say
        </h2>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="bg-white border border-gray-200 rounded-2xl p-8 flex flex-col justify-between"
            >
              {/* Company */}
              <div className="text-2xl font-bold mb-6">
                {t.company}
              </div>

              {/* Quote */}
              <p className="text-gray-700 leading-relaxed mb-8">
                {t.quote}
              </p>

              {/* User */}
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gray-300" />
                <div>
                  <p className="font-semibold text-gray-900">
                    {t.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {t.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default TestimonialsSection;
