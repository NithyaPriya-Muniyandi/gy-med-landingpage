const Fee = () => {
  return (
    <section className="bg-[#0D0E3A] text-white py-8 md:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
         <div class="max-w-2xl h-[2px] bg-gradient-to-r from-transparent via-[#F8E71D] to-transparent mx-auto mb-6"></div>
          <p className="text-md mb-8">
            Texila American University Zambia, in collaboration with the Ministry of Education, proudly presents the Texila National Quiz Competition 2026, a prestigious academic competition designed to identify and celebrate the brightest Grade 11 and Grade 12 pupils across Zambia.
This national academic initiative focuses primarily on STEM subjects (Science, Technology, Engineering and Mathematics) while also testing learners’ critical thinking, problem solving, and general knowledge.
Secondary schools across Zambia are invited to register two of their best pupils to represent their institution in this exciting national academic challenge.
The first stage of the competition will involve a highly monitored online screening examination.
          </p>

          <div className="flex flex-col md:flex-row justify-around items-center mb-8">
            
            <div className="text-center md:w-1/2">
              
              <p className="text-2xl font-semibold">
                Registration Deadline: 30th April 2026
              </p>
              {/*<hr className="border-[#D4D9EE] m-6" />*/}
            </div>

          

          </div>

           <a
                href="#apply-form"
                className="inline-flex items-center justify-center w-full md:w-auto px-8 py-4 rounded-2xl bg-[#FAEF6F] text-[#000] text-base md:text-lg font-semibold shadow-lg hover:scale-105 hover:bg-[#F8FAFC] transition-all duration-300"
              >
                Register Your School Team
              </a>
        
        </div>
        <div class="max-w-2xl h-[2px] bg-gradient-to-r from-transparent via-[#F8E71D] to-transparent mx-auto mt-8"></div>
      </div>
    </section>
  );
};

export default Fee;