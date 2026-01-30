import React from "react";

const DueDiligenceSection = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* ================= LEFT DASHBOARD MOCK ================= */}
          <div className="bg-[#F6ECE4] rounded-3xl p-10">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">

              {/* Header */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <p className="text-xs text-gray-500">Supplier</p>
                    <h4 className="text-lg font-bold text-gray-900">
                      TrueVero
                    </h4>
                  </div>
                  <span className="text-xs bg-orange-100 text-orange-700 px-3 py-1 rounded-full">
                    In Progress
                  </span>
                </div>

                {/* Progress */}
                <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                  <div className="bg-green-500 h-2 rounded-full w-[75%]" />
                </div>
                <p className="text-xs text-gray-500">75% Complete</p>
              </div>

              {/* Questionnaire */}
              <div className="mb-6">
                <h5 className="text-sm font-semibold mb-3">
                  Questionnaire Completion: 94%
                </h5>

                <div className="space-y-2 text-sm">
                  <Row label="Operational Resilience" status="complete" />
                  <Row label="Sub-Contracting and Sub-Processors" status="partial" />
                  <Row label="Government Access" status="review" />
                </div>
              </div>

              {/* Evidence */}
              <div>
                <h5 className="text-sm font-semibold mb-3">
                  Documentation & Evidence: 80%
                </h5>

                <div className="space-y-2 text-sm">
                  <Row label="ISO 27001 Certificate" status="validated" />
                  <Row label="Audit Report Summary" status="validated" />
                  <Row label="Yearly Penetration Test" status="flagged" />
                  <Row label="Cyber Incident Management Policy" status="validated" />
                  <Row label="BCP/DR Test Results" status="missing" />
                </div>
              </div>

            </div>
          </div>

          {/* ================= RIGHT CONTENT ================= */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Due Diligence
            </h2>

            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Minimize third-party risk by ensuring vendor compliance with company policies and regulations.
            </p>

            <ul className="space-y-4 text-gray-700 mb-10 list-disc list-inside">
              <li>AI copilot analyzes questionnaires and evidence</li>
              <li>Automatically follow-up with vendors on missing documentation</li>
              <li>Extract unstructured data from emails</li>
            </ul>

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md font-semibold transition">
              BOOK A DEMO
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

/* ================= Helper Row Component ================= */
const Row = ({ label, status }) => {
  const statusMap = {
    complete: {
      text: "AI Analysis Complete",
      bg: "bg-green-100",
      color: "text-green-700",
      dot: "bg-green-500",
    },
    partial: {
      text: "Partially Submitted",
      bg: "bg-yellow-100",
      color: "text-yellow-700",
      dot: "bg-yellow-500",
    },
    review: {
      text: "AI Review In Progress",
      bg: "bg-orange-100",
      color: "text-orange-700",
      dot: "bg-orange-500",
    },
    validated: {
      text: "Validated",
      bg: "bg-green-100",
      color: "text-green-700",
      dot: "bg-green-500",
    },
    flagged: {
      text: "Flagged",
      bg: "bg-red-100",
      color: "text-red-700",
      dot: "bg-red-500",
    },
    missing: {
      text: "Missing",
      bg: "bg-red-100",
      color: "text-red-700",
      dot: "bg-red-500",
    },
  };

  const s = statusMap[status];

  return (
    <div className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2">
      <span className="text-gray-800">{label}</span>
      <span className={`text-xs px-3 py-1 rounded-full ${s.bg} ${s.color}`}>
        {s.text}
      </span>
    </div>
  );
};

export default DueDiligenceSection;
