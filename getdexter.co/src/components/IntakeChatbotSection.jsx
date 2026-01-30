import React from "react";

const IntakeChatbotSection = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* ================= LEFT CONTENT ================= */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Intake Chatbot
            </h2>

            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Streamline procurement requests with an AI chatbot that guides employees through the right purchasing workflow.
            </p>

            <ul className="space-y-4 text-gray-700 mb-10 list-disc list-inside">
              <li>
                Route requests to the right category and workflow, with a conversational interface
              </li>
              <li>
                Suggest existing suppliers to consolidate spend
              </li>
              <li>
                Extract complete requirements to set up sourcing events
              </li>
            </ul>

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md font-semibold transition">
              BOOK A DEMO
            </button>
          </div>

          {/* ================= RIGHT CHAT MOCKUP ================= */}
          <div className="relative">
            {/* Beige Background Panel */}
            <div className="bg-[#F6ECE4] rounded-3xl p-10">
              
              {/* Chat Window */}
              <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6 max-w-md mx-auto">
                
                {/* User Message */}
                <div className="flex items-start gap-3 justify-end">
                  <div className="bg-[#B99A8F] text-white text-sm rounded-xl px-4 py-3 max-w-xs">
                    The Berlin office air conditioning is broken, I want to hire this local service company I found: hansa-technik.de
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-300" />
                </div>

                {/* Bot Message */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-xs font-bold">
                    ✕
                  </div>
                  <div className="bg-gray-50 text-sm rounded-xl px-4 py-3 text-gray-700">
                    <p className="mb-2">
                      Thanks for the details. Just a heads up: Hansa Technik GmbH is not an approved vendor for our Berlin facilities.
                    </p>
                    <p className="mb-2">
                      We already have an active service agreement with <strong>KlimaTech Berlin GmbH</strong> for all HVAC maintenance and repair in Berlin.
                    </p>
                    <p>
                      They handle standard and emergency calls and offer same-day response for issues.
                    </p>
                  </div>
                </div>

                {/* Bot Follow-up */}
                <div className="bg-orange-50 border border-orange-100 text-sm rounded-xl px-4 py-3 text-orange-700">
                  Would you like me to create a PO for KlimaTech Berlin?
                </div>

                {/* User Reply */}
                <div className="flex items-start gap-3 justify-end">
                  <div className="bg-[#B99A8F] text-white text-sm rounded-xl px-4 py-3 max-w-xs">
                    Yes, create a PO and give me their contact info and phone number
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-300" />
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default IntakeChatbotSection;
