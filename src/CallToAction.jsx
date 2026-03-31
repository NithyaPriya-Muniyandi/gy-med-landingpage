const CallToAction = () => {
  return (
    <section className="bg-gradient-to-r from-[#092E5F] via-[#0B3C7A] to-[#0E4B94] py-12 md:py-20">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 items-center">
            
            {/* Left Content */}
            <div className="md:col-span-7 p-8 md:p-12 text-white">
             
             <h2 className="font-poppins text-xl md:text-3xl font-semibold text-white tracking-wide mb-6">
          Register Your School Team Today
        </h2>
             
              <p className="text-base md:text-lg text-white/90 leading-relaxed mb-3">
                Only two pupils per school are allowed.
              </p>

              <p className="text-sm md:text-base text-white/80 leading-relaxed max-w-2xl">
                Compete with the best young minds across Zambia in the Battle for Best Minds.
              </p>
            </div>

            {/* Right Button Area */}
            <div className="md:col-span-5 p-8 md:p-12 flex md:justify-center">
              <a
                href="#apply-form"
                className="inline-flex items-center justify-center w-full md:w-auto px-8 py-4 rounded-2xl bg-[#FAEF6F] text-[#000] text-base md:text-lg font-semibold shadow-lg hover:scale-105 hover:bg-[#F8FAFC] transition-all duration-300"
              >
                Register Your School Team
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;