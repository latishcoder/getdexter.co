import React from "react";

const BidEvaluationSection = () => {
  return (
    <section className="w-full bg-white">
      <div className="max-w-7xl mx-auto px-6 py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* ================= LEFT VISUAL ================= */}
          <div className="bg-[#F6ECE4] rounded-3xl p-10">
            
            {/* Top Files */}
            <div className="flex justify-between items-start mb-8">
              {/* Supplier A */}
              <div className="bg-white rounded-lg shadow p-4 text-sm">
                <div className="text-red-500 text-xs border border-red-400 rounded px-2 py-1 inline-block mb-2">
                  ⛔ Missing fields
                </div>
                <div className="font-semibold mb-1">Supplier A</div>
                <div>SKU: A2840</div>
                <div>Qty: 128 kg</div>
                <div>Unit Price: €293</div>
              </div>

              {/* Supplier B */}
              <div className="bg-white rounded-lg shadow p-4 text-sm">
                <div className="text-red-500 text-xs border border-red-400 rounded px-2 py-1 inline-block mb-2">
                  ⛔ Broken formula
                </div>
                <div className="font-semibold mb-1">Supplier B</div>
                <div>SKU: 910</div>
                <div>Qty: 2 pallets</div>
                <div>Unit Price: RMB 24,725</div>
              </div>
            </div>

            {/* Dexter Flow */}
            <div className="text-center my-6">
              <div className="text-orange-500 text-2xl font-bold mb-2">
                de<span className="font-light">x</span>ter
              </div>
              <div className="text-orange-500 text-xl">↓</div>
            </div>

            {/* Scorecards */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Card 1 */}
                <div className="bg-yellow-50 rounded-xl p-4">
                  <div className="text-lg font-bold text-yellow-600 mb-2">
                    68 / 100
                  </div>
                  <div className="text-sm">Completeness: 82</div>
                  <div className="text-sm">Quality: 62</div>
                  <div className="text-sm">Alignment: 55</div>
                </div>

                {/* Card 2 */}
                <div className="bg-green-50 rounded-xl p-4">
                  <div className="text-lg font-bold text-green-600 mb-2">
                    82 / 100
                  </div>
                  <div className="text-sm">Completeness: 85</div>
                  <div className="text-sm">Quality: 78</div>
                  <div className="text-sm">Alignment: 82</div>
                </div>

                {/* Card 3 */}
                <div className="bg-red-50 rounded-xl p-4">
                  <div className="text-lg font-bold text-red-600 mb-2">
                    54 / 100
                  </div>
                  <div className="text-sm">Completeness: 75</div>
                  <div className="text-sm">Quality: 45</div>
                  <div className="text-sm">Alignment: 35</div>
                </div>

              </div>
            </div>
          </div>

          {/* ================= RIGHT CONTENT ================= */}
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Bid Evaluation
            </h2>

            <p className="text-gray-700 text-lg leading-relaxed mb-6">
              Make it easier for suppliers to submit bids and buyers to evaluate bids.
              Dexter structures all supplier responses into clear scorecards and
              presents recommendations.
            </p>

            <ul className="space-y-4 text-gray-700 mb-10 list-disc list-inside">
              <li>
                Automatically extracts pricing and terms from any bid format
              </li>
              <li>
                Normalizes units and responses for true apples-to-apples comparison
              </li>
              <li>
                Scores bids against your weighted criteria
              </li>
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

export default BidEvaluationSection;
