import bookIcon from "./assets/book.webp";
import arrowIcon from "./assets/Vector.webp";
import bgLeft from "./assets/bg-shape-left.webp";
import bgRight from "./assets/bg-shape-right.webp";

const features = [
  {
    title: "Encourage interest in STEM education",
    //desc: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    title: "Promote critical thinking and analytical skills",
    //desc: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    title: "Recognize academically talented pupils",
    //desc: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
  {
    title: "Create healthy academic competition among schools",
    //desc: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
   {
    title: "Inspire learners to pursue careers in science and innovation",
    //desc: "Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  },
];

const About = () => {
  return (
    <section className="relative bg-brandBlue py-8 md:py-16 overflow-hidden">

      {/* Background Shapes */}
      <img
        src={bgLeft}
        alt="Background Left Shape"
        className="absolute left-0 top-1/2 -translate-y-1/2 md:w-80 pointer-events-none"
      />
      <img
        src={bgRight}
        alt="Background Right Shape"
        className="absolute right-0 top-1/2 -translate-y-1/2 md:w-80 pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto px-4">

        {/* Heading */}
        <h2 className="text-center font-poppins text-white text-xl mb-8 md:text-4xl font-semibold tracking-wide">
          About the Competition
        </h2>
        <p className="mt-3 text-center text-sm md:text-base text-white/80 max-w-2xl mx-auto">
          The Texila National Quiz Competition is a national academic initiative aimed at promoting excellence in Science, Technology, Engineering, and Mathematics (STEM) among secondary school learners in Zambia.
        </p>
         <p className="mt-3 text-center text-sm md:text-base text-white/80 max-w-2xl mx-auto">
          The competition seeks to:
        </p>

        {/* Cards */}
      <div className="mt-6 md:mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6 md:gap-0">

  {features.map((item, index) => (
    <div
      key={index}
      className={`group relative px-4 md:px-6 py-4 md:py-8 text-center md:text-left
        ${index === 0 ? "" : "border-t-2 md:border-t-0 md:border-l-2 border-white/20"}
      `}
    >

     <img
  src={bookIcon}
  alt="bookIcon"
  className="mx-auto md:mx-0 mb-4 md:mb-6
             transition-transform duration-700 ease-in-out
             [transform-style:preserve-3d]
             group-hover:[transform:rotateY(180deg)]"
/>


      {/* Title */}
     <h3 className="font-poppins text-base font-medium tracking-wide text-[#FAEF6F] md:min-h-[60px] flex items-start justify-center md:justify-start">
  {item.title}
</h3>


      {/* Description */}
      <p className="mt-3 text-sm md:text-base text-white/80 leading-relaxed">
        {item.desc}
      </p>

      {/* Arrow */}
      <div className="mt-6 flex justify-center md:justify-end">
        <img
          src={arrowIcon}
          alt="Arrow"
          className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-2 group-hover:scale-110"
        />
      </div>

    </div>
  ))}

</div>

      </div>
    </section>
  );
};

export default About;
