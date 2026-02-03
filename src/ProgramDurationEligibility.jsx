const ProgramDurationEligibility = () => {
  return (
    <section className="bg-brandBlue w-full">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 text-white items-stretch">

          <div className="py-8 md:py-16 md:pr-6 md:border-r-2 border-[#44A2CF]
                          flex flex-col md:flex-row
                          items-center 
                          text-center md:text-left gap-3">
            <div className="text-[#FAEF6F] font-poppins text-5xl md:text-6xl font-semibold leading-none">
              4
            </div>
            <div>
              <h4 className="font-poppins text-base md:text-lg font-semibold tracking-wider">
                Years Program
              </h4>
              <p className="mt-1 text-sm md:text-base text-white/80">
                (for students who have completed the premed requirements)
              </p>
            </div>
          </div>

          <div className="py-8 md:py-16 md:px-6 md:border-r-2 border-[#44A2CF]
                          flex flex-col md:flex-row
                          items-center 
                          text-center md:text-left gap-3">
            <div className="text-[#FAEF6F] font-poppins text-5xl md:text-6xl font-semibold leading-none">
              5.5
            </div>
            <div>
              <h4 className="font-poppins text-base md:text-lg font-semibold tracking-wider">
                Years Program
              </h4>
              <p className="mt-1 text-sm md:text-base text-white/80">
                (for students after high school)
              </p>
            </div>
          </div>

          <div className="py-8 md:py-16 md:pl-10 flex flex-col justify-center text-center md:text-left">
            <h4 className="font-poppins text-xl md:text-4xl font-semibold tracking-wide mb-6">
              Eligibility
            </h4>
            <p className="text-sm md:text-base text-white/80 leading-relaxed max-w-md mx-auto md:mx-0">
              Completion of secondary education with credits or C in Biology,
              Chemistry, Physics, Math’s and English
            </p>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProgramDurationEligibility;
