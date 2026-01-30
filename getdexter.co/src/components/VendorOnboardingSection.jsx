import React from "react";

const VendorOnboardingSection = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* ================= LEFT CONTENT ================= */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Vendor Onboarding
            </h2>

            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              No more long, confusing questionnaires for onboarding vendors — Dexter's AI onboarding assistant guides them
              through profile setup and documentation collection.
            </p>

            <ul className="space-y-4 text-gray-700 mb-10 list-disc list-inside">
              <li>
                AI assistant extracts relevant information from uploaded documents
              </li>
              <li>
                Combines internal and external data to populate missing information
              </li>
              <li>
                Chatbot instantly answers questions in your vendor’s language
              </li>
            </ul>

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md font-semibold transition">
              BOOK A DEMO
            </button>
          </div>

          {/* ================= RIGHT CHAT + DOC UI ================= */}
          <div className="bg-[#F6ECE4] rounded-3xl p-10">
            <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6 max-w-md mx-auto">
              
              {/* Bot Intro */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-xs font-bold">
                  ✕
                </div>
                <div className="bg-orange-50 text-sm rounded-xl px-4 py-3 text-orange-800">
                  <p className="mb-2">
                    Welcome back, Alice. Let’s continue setting up your vendor profile.
                  </p>
                  <p>
                    Next, please upload your <strong>ISO 22301</strong> certification.
                  </p>
                </div>
              </div>

              {/* File Upload */}
              <div className="flex items-start gap-3 justify-end">
                <div className="bg-gray-100 text-sm rounded-xl px-4 py-3">
                  UKAS...22301-2025.pdf
                </div>
                <div className="w-8 h-8 rounded-full bg-gray-300" />
              </div>

              {/* Confirmation */}
              <div className="bg-gray-50 text-sm rounded-xl px-4 py-3 text-gray-700">
                Is this the right document?
              </div>

              {/* Extracted Data */}
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white text-xs font-bold">
                  ✕
                </div>
                <div className="bg-orange-50 text-sm rounded-xl px-4 py-3 text-orange-800">
                  <p className="mb-2">
                    Yes, that looks like your ISO 22301 certificate. I’ve extracted the following information:
                  </p>
                  <ul className="text-xs space-y-1 mb-2">
                    <li><strong>Certificate Number:</strong> BCMS-2025-0457</li>
                    <li><strong>Issue Date:</strong> 15 January 2025</li>
                    <li><strong>Expiry Date:</strong> 14 January 2028</li>
                    <li>
                      <strong>Certification Body:</strong> Global Certification Services (Accredited by UKAS)
                    </li>
                  </ul>
                  <p>
                    Please confirm if those details are correct and I’ll go ahead and update your profile.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default VendorOnboardingSection;
