const accreditations = [
  {
    stage: "1",
    title: "Online Screening Examination",
  },
  {
    stage: "2",
    title: "National Semi-Final (Online)",
  },
  {
    stage: "3",
    title: "National Grand Finale (Physical Event in Lusaka)",
  },
];

const CompetitionStructure = () => {
  return (
    <section className="bg-white pt-8 md:pt-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-center pb-6 font-poppins text-xl md:text-4xl font-semibold text-black tracking-wide">
          Competition Structure
        </h2>
        

       <section className=" pb-10 md:pb-16">
  <div className="max-w-7xl mx-auto px-4">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center">
      {accreditations.map((item, index) => (
        <div key={index} className="relative">
          {/* connector line */}
          {index !== accreditations.length - 1 && (
            <div className="hidden md:flex absolute top-1/2 -right-10 z-0 items-center">
              <span className="w-8 h-[2px] bg-black"></span>
              <span className="w-2 h-2 rounded-full bg-black mx-1"></span>
              <span className="w-8 h-[2px] bg-black"></span>
            </div>
          )}

          {/* card */}
          <div className="relative bg-white/80 border border-white rounded-sm shadow-[0_18px_30px_rgba(173,216,230,0.35)] px-8 py-10 min-h-[220px] flex items-center justify-center">
            {/* big number */}
            <span
              className={`absolute -left-3 top-1/2 -translate-y-1/2 text-7xl md:text-8xl font-extrabold leading-none ${
                index === 0
                  ? "text-[#0D0E3A]"
                  : index === 1
                  ? "text-[#1c4d8d]"
                  : "text-[#238632]"
              }`}
            >
              {item.stage}
            </span>

            {/* content */}
            <div className="text-center max-w-[180px]">
              <h3 className="text-xl md:text-2xl font-bold uppercase tracking-wide text-[#0F172A] mb-3">
                Stage {item.stage}
              </h3>
              <p className="text-sm md:text-base text-[#1E293B] leading-relaxed">
                {item.title}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

      
        </div>
    </section>
  );
};

export default CompetitionStructure;
