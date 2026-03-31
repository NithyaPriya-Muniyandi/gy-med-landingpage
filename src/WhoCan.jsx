const WhoCan = () => {
  return (
   
     <section className="bg-[#0D0E3A] py-10 md:py-16">
  <div className="max-w-6xl mx-auto px-4">
    <h2 className="text-center font-poppins text-xl md:text-4xl font-semibold text-white tracking-wide mb-6">
          Online Screening Examination
        </h2>


          <p className="text-md mb-12 text-white text-center">
           All registered teams will participate in an Online Screening Examination, which will determine the schools that will progress to the next stage of the competition.
          </p>
     
      <h3 className="text-2xl md:text-3xl text-white text-center ">
          Key Features of the Online Exam
        </h3>
      <div className="p-6 md:p-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 mb-8">
          {[
            "The exam will be written jointly by the two registered pupils",
            "Pupils may consult each other only",
            "No assistance from teachers, parents, or any other individuals is allowed",
            "The exam will be conducted using advanced online monitoring tools",
            "The exam session will be live monitored and recorded",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl px-5 py-4 flex items-start gap-4"
            >
              <span className="w-8 h-8 rounded-full bg-[#DBEAFE] text-[#1D4ED8] flex items-center justify-center font-bold text-sm shrink-0">
                {index + 1}
              </span>
              <p className="text-[#1F2937] text-sm md:text-base font-medium leading-relaxed">
                {item}
              </p>
            </div>
          ))}
        </div>

        <div class="bg-[#EFF6FF] border-l-4 border-[#2563EB] rounded-xl px-5 py-4"><p class="text-[#1E3A8A] text-sm md:text-base font-medium leading-relaxed">Any form of cheating, external assistance, or violation of the examination rules will lead to immediate disqualification.</p></div>
           <div className="text-center mt-8">
           <a
                href="#apply-form"
                className="inline-flex items-center justify-center w-full md:w-auto px-8 py-4 rounded-2xl bg-[#FAEF6F] text-[#000] text-base md:text-lg font-semibold shadow-lg hover:scale-105 hover:bg-[#F8FAFC] transition-all duration-300"
              >
                Register Your School Team
              </a>
          </div>
    </div>
  </div>
</section>

  );
};

export default WhoCan;