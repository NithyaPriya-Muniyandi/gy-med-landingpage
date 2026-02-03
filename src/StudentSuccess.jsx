import { useState } from "react";
import student1 from "./assets/student-video-1.webp";
import student2 from "./assets/student-video-2.webp";
import playBtn from "./assets/video-btn.webp";

const students = [
  {
    image: student1,
    name: "Dr. Osbert MC Andrew’s",
    desc: "A Journey of Transformation at TAU",
    location: "Guyana",
  },
  {
    image: student2,
    name: "Dr. Shyline Pragda Maphosa’s",
    desc: "Inspiring Experience at TAU",
    location: "Guyana",
  },
  {
    image: student1,
    name: "Dr. Osbert MC Andrew’s",
    desc: "A Journey of Transformation at TAU",
    location: "Guyana",
  },
];

const StudentSuccess = () => {
  const [open, setOpen] = useState(false);

  return (
    <section className="bg-white py-8 md:py-16">
      <div className="max-w-6xl mx-auto px-4">

        {/* Heading */}
        <h2 className="text-center font-poppins text-xl md:text-4xl font-semibold text-black tracking-wide mb-8">
          Find Your Success at Texila
        </h2>
        <p className="mt-2 text-center max-w-xl mx-auto text-center font-poppins text-sm md:text-base">
          Discover the Caribbean medical school experience through students and alumni!
        </p>

        {/* Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {students.map((item, index) => (
            <div key={index} className="text-center">

              {/* Image Card */}
              <div className="relative mx-auto max-w-[300px] overflow-hidden">

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-auto"
                />

                {/* Play Button */}
                <button
                  onClick={() => setOpen(true)}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <img
                    src={playBtn}
                    alt="Play Video"
                    className="w-14 h-14 animate-pulse"
                  />
                </button>
              </div>

              {/* Text */}
              <h3 className="mt-4 mb-2 font-poppins text-sm md:text-base font-semibold text-black">
                {item.name}
              </h3>
              <p className="font-poppins text-sm md:text-base">
                {item.desc}
              </p>
              <p className="font-poppins text-sm md:text-base">
                {item.location}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal */}
     {open && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4"
    onClick={() => setOpen(false)}
  >
    <div
      className="relative w-full max-w-3xl bg-black rounded-lg overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        onClick={() => setOpen(false)}
        className="absolute top-2 right-2 z-10 text-white text-xl"
      >
        ✕
      </button>

      <video
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        controls
        autoPlay
        className="w-full h-auto"
      />
    </div>
  </div>
)}

    </section>
  );
};

export default StudentSuccess;
