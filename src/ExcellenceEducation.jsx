import accm from "./assets/ACCM.webp";
import caam from "./assets/CAAM-HP.webp";
import ecfmg from "./assets/ECFMG.webp";
import bac from "./assets/bac.webp";
import rightarrow from "./assets/right-arrow.webp";

const accreditations = [
  {
    img: accm,
    title: "Accreditation Commission on Colleges of Medicine",
  },
  {
    img: caam,
    title:
      "Caribbean Accreditation Authority for Education in Medicine and Other Health Professions",
  },
  {
    img: ecfmg,
    title: "Educational Commission for Foreign Medical Graduates",
  },
  {
    img: bac,
    title: "British Accreditation Council",
  },
];

const ExcellenceEducation = () => {
  return (
    <section className="bg-white py-8 md:py-16">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <h2 className="text-center font-poppins text-xl md:text-4xl font-semibold text-black tracking-wide">
          Explore our Excellence in Education
        </h2>

        {/* Subtext */}
        <p className="mt-8 text-center font-poppins text-sm md:text-base  max-w-3xl mx-auto">
          It is a long established fact that a reader will be distracted by the readable
          content of a page when looking at its layout.
        </p>

        {/* Logos */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">

          {accreditations.map((item, index) => (
            <div key={index} className="text-center group">

              {/* Circle */}
              <div className="mx-auto w-40 h-40 rounded-full border border-blue-400 flex items-center justify-center
                              transition-all duration-300
                              group-hover:scale-105
                              group-hover:shadow-[0_0_20px_rgba(59,130,246,0.35)]">
                <img
                  src={item.img}
                  alt={item.title}
                />
              </div>

              {/* Title */}
              <p className="mt-5 font-poppins text-sm md:text-base text-black leading-loose">
                {item.title}
              </p>

            </div>
          ))}

        </div>

       <div className="flex justify-center">
                <a
                  href="#apply"
                  className="inline-flex items-center gap-2 rounded-md px-6 py-3 mt-8 font-poppins text-sm md:text-base text-white bg-brandBlue shadow-lg hover:bg-[#092E5F] transition"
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

export default ExcellenceEducation;
