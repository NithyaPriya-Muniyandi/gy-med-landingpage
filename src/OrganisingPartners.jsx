const OrganisingPartners = () => {
  return (
    <section className="w-full bg-white py-10 md:py-16">
      <div className="max-w-6xl mx-auto px-4">
        <div className="rounded-[28px] border border-[#D9E2EC] bg-gradient-to-br from-[#F8FBFF] to-[#EEF4FB] shadow-[0_10px_35px_rgba(9,46,95,0.08)] overflow-hidden">
          
          {/* Header */}
          <div className="bg-[#092E5F] px-6 md:px-10 py-5 md:py-6">
            <h2 className="font-poppins text-2xl md:text-4xl font-semibold text-white text-center">
              
              Organising Partners
            </h2>
          </div>

          {/* Content */}
          <div className="px-6 md:px-10 py-8 md:py-10">
          
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              
              {/* TAU Zambia */}
              <div className="rounded-2xl border border-[#D6E4F0] bg-white p-6 md:p-8 shadow-sm text-center">
                <div className="mb-4">
                  <div className="mx-auto flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-[#E6EEF8] text-[#092E5F] text-xl md:text-2xl font-bold">
                    1
                  </div>
                </div>
                 <p className="font-poppins text-sm md:text-base text-[#64748B]">
                  This competition is organised by:
                </p>
                <h3 className="font-poppins text-lg md:text-2xl font-semibold text-[#092E5F] mb-2">
                  Texila American University Zambia
                </h3>
               
              </div>

              {/* Ministry of Education */}
              <div className="rounded-2xl border border-[#D6E4F0] bg-white p-6 md:p-8 shadow-sm text-center">
                <div className="mb-4">
                  <div className="mx-auto flex h-14 w-14 md:h-16 md:w-16 items-center justify-center rounded-full bg-[#E6EEF8] text-[#092E5F] text-xl md:text-2xl font-bold">
                    2
                  </div>
                </div>
                <p className="font-poppins text-sm md:text-base text-[#64748B] mb-2">
                  In collaboration with:
                </p>
                <h3 className="font-poppins text-lg md:text-2xl font-semibold text-[#092E5F]">
                  Ministry of Education – Republic of Zambia
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrganisingPartners;