const SubjectAreas = () => {
  const subjectAreas = [
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
    "Logical Reasoning",
    "Applied Science",
    "Basic Technology Concepts",
  ];

  const participationPoints = [
    "Registered Secondary Schools in Zambia",
    "Grade 11 and Grade 12 pupils only",
    "Each school must nominate only TWO pupils",
  ];

  return (
    <section className="bg-[#F9F9F9] py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
          
          {/* Left Side - Subject Areas Covered */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              Subject Areas Covered
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-6">
              The quiz questions will primarily focus on STEM-related subjects, including:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {subjectAreas.map((item, index) => (
                <div
                  key={index}
                  className="bg-white border border-[#D9E2EC] rounded-2xl px-5 py-4 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#DBEAFE] text-[#1D4ED8] flex items-center justify-center font-bold text-sm shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[#1F2937] text-sm md:text-base font-medium leading-relaxed">
                      {item}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm md:text-base leading-relaxed">
              Some questions may also include general knowledge and current affairs
              related to science, technology, and innovation.
            </p>
          </div>

          {/* Right Side - Who Can Participate */}
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold mb-4">
              Who Can Participate
            </h2>

            <p className="text-sm md:text-base leading-relaxed mb-6">
              Participation is open to:
            </p>

            <div className="space-y-4">
              {participationPoints.map((item, index) => (
                <div
                  key={index}
                  className="bg-white border border-[#D9E2EC] rounded-2xl px-5 py-4 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#DBEAFE] text-[#1D4ED8] flex items-center justify-center font-bold text-sm shrink-0">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-[#1F2937] text-sm md:text-base font-medium leading-relaxed">
                      {item}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-[#E8F1FB] border-l-4 border-[#1D4ED8] rounded-xl p-4">
              <p className="text-sm md:text-base font-semibold text-[#0F172A] mb-2">
                Important:
              </p>
              <p className="text-sm md:text-base leading-relaxed text-[#334155]">
                The two pupils will represent their school as one team throughout
                the competition.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SubjectAreas;