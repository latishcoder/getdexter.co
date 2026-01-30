import React from "react";

const InvoiceMatchingSection = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* ================= LEFT CONTENT ================= */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Invoice Matching & Approvals
            </h2>

            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Dexter's AI prevents overbilling by checking what you ordered vs.
              what you're invoiced for.
            </p>

            <ul className="space-y-4 text-gray-700 mb-10 list-disc list-inside">
              <li>Match goods receipts, POs, and invoices line by line</li>
              <li>Flag overbillings, missing items, or fraud</li>
              <li>Ensure compliance with configurable approval workflows</li>
            </ul>

            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-md font-semibold transition">
              BOOK A DEMO
            </button>
          </div>

          {/* ================= RIGHT INVOICE UI MOCK ================= */}
          <div className="bg-[#F6ECE4] rounded-3xl p-10">
            <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md mx-auto">

              {/* Header */}
              <h4 className="text-lg font-bold mb-4">Invoice Match</h4>

              {/* Meta Cards */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 rounded-xl p-4 text-sm">
                  <p className="font-semibold">
                    Packing Slip: <span className="text-blue-600">456112</span>
                  </p>
                  <p className="text-gray-600">
                    Delivery Date: 2025-04-27
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-4 text-sm">
                  <p className="font-semibold">
                    Invoice: <span className="text-blue-600">INV-904312</span>
                  </p>
                  <p className="text-gray-600">
                    Invoice Date: 2025-04-27
                  </p>
                </div>
              </div>

              {/* Table Header */}
              <div className="grid grid-cols-5 gap-2 text-xs text-gray-500 font-semibold border-b pb-2 mb-3">
                <div>SKU</div>
                <div className="col-span-2">Description</div>
                <div className="text-center">Qty Rec</div>
                <div className="text-center">Qty Inv</div>
              </div>

              {/* Rows */}
              <Row
                sku="710107"
                desc="Adapterplatine RAC SG - IOT Adapter"
                rec={122}
                inv={139}
                diff="+17"
                status="error"
              />
              <Row
                sku="708179"
                desc="LINK PCBA cable cellular interface"
                rec={25}
                inv={23}
                diff="-2"
                status="warn"
              />
              <Row
                sku="682577"
                desc="MelCloud IOT Adapter LAN 2G LTE-M"
                rec={52}
                inv={52}
                diff="0"
                status="ok"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

/* ================= Helper Row ================= */
const Row = ({ sku, desc, rec, inv, diff, status }) => {
  const statusMap = {
    error: "text-red-600",
    warn: "text-yellow-600",
    ok: "text-green-600",
  };

  return (
    <div className="grid grid-cols-5 gap-2 items-center bg-gray-50 rounded-lg px-3 py-2 mb-2 text-sm">
      <div>{sku}</div>
      <div className="col-span-2 text-gray-800 leading-tight">
        {desc}
      </div>
      <div className="text-center">{rec}</div>
      <div className="text-center">{inv}</div>
      <div className={`text-center font-semibold ${statusMap[status]}`}>
        {diff}
      </div>
    </div>
  );
};

export default InvoiceMatchingSection;
