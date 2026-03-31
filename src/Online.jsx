const Online = () => {
  return (
<section className="bg-[#0D0E3A] py-10 md:py-16">
  <div className="max-w-6xl mx-auto">

      <h2 className="text-center font-poppins mb-5 text-xl md:text-4xl font-semibold text-white tracking-wide">
          Online Examination Requirements
        </h2>

     
        <p className="text-[#fff] text-base text-center md:text-lg leading-relaxed mb-6">
          To participate in the online screening examination, schools must ensure:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 mb-8">
          {[
            "Stable internet connection",
            "Laptop or desktop computer",
            "Webcam enabled device",
            "Quiet examination environment",
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-3 bg-[#F8FAFC] border border-[#E5E7EB] rounded-2xl px-5 py-4"
            >
              <div className="w-8 h-8 rounded-full bg-[#DBEAFE] flex items-center justify-center text-[#1D4ED8] font-bold">
                ✓
              </div>
              <p className="text-[#1F2937] text-sm md:text-base font-medium">
                {item}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-[#EFF6FF] border-l-4 border-[#2563EB] rounded-xl px-5 py-4">
          <p className="text-[#1E3A8A] text-sm md:text-base font-medium leading-relaxed">
            The two pupils must sit together using a single device during the examination.
          </p>
        </div>
     
   
  </div>
</section>
  );
};

export default Online;