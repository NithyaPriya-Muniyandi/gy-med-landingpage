import structureImg from "./assets/structure.webp";
import rightarrow from "./assets/right-arrow.webp";
const ProgramStructure = () => {
  return (
    <section className="w-full bg-white py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4">

        <h2 className="text-center font-poppins mb-8 text-xl md:text-4xl font-semibold text-black tracking-wide">
          Program Structure
        </h2>
        <p className="mt-2 text-center font-poppins text-sm md:text-base text-black max-w-3xl mx-auto">
          It is a long established fact that a reader will be distracted by the readable
          content of a page when looking at its layout.
        </p>

        <div className="mt-10 flex justify-center">
          <img
            src={structureImg}
            alt="Program Structure"
          />
        </div>

         <div className="flex justify-center">
         <a
           href="#apply"
           className="inline-flex items-center gap-2 rounded-md px-6 py-3 mt-5 font-poppins text-sm md:text-base text-white bg-brandBlue shadow-lg hover:bg-[#092E5F] transition"
         >
           Apply Today
           <img
             src={rightarrow}
             alt="Arrow"
             className="w-5 h-5"
           />
         </a>
       </div>

      </div>
    </section>
  );
};

export default ProgramStructure;
