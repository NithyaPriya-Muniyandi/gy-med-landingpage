import React from "react";

const OtherFee = () => {
  return (
    <section className="bg-[#fff] pb-10 md:pb-16">
  <div className="max-w-6xl mx-auto px-4">
    <h2 className="text-3xl md:text-4xl font-bold text-center text-[#000] mb-10">
      Important Dates
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {[
        ["Registration Opens", "Immediately"],
        ["Registration Deadline", "30th April 2026"],
        ["Online Screening Examination", "15th May 2026"],
        ["National Semi-Final", "29th May 2026"],
        ["Grand Finale", "3rd July 2026"],
      ].map(([activity, date], index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-sm border border-[#DCE3EA] p-6 flex items-start justify-between gap-4"
        >
          <div>
            <p className="text-lg font-semibold text-[#1F2937]">{activity}</p>
          
          </div>
          <div className="text-right">
            <p className="text-base md:text-lg font-bold text-[#2563EB]">{date}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>


  );
};

export default OtherFee;