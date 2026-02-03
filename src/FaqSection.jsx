import { useState } from "react";
import rightarrow from "./assets/right-arrow.webp";
const faqs = [
  {
    question: "What are the academic requirements for students coming from high school?",
    answer: (
      <>
        Students applying after high school can join the 5.5-year MD Program.
        You must have at least 50% in the following subjects:
        <br />
        <span className="font-medium">
          Biology | Chemistry or Physics | Mathematics | English
        </span>
      </>
    ),
  },
  {
    question: "What are the academic requirements for degree holders?",
    answer: "Degree holders must meet the eligibility criteria set by the university.",
  },
  {
    question: "What academic guidance is available for MD students?",
    answer: "Students receive continuous academic support and mentoring throughout the program.",
  },
  {
    question: "Where is most of the TAU faculty from?",
    answer: "The faculty consists of experienced professors from various international institutions.",
  },
  {
    question: "Which are the clinical affiliate hospitals for the MD Program?",
    answer: "Clinical training is conducted at affiliated teaching hospitals approved by the university.",
  },
];

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-brandBlue py-8 md:py-16">
      <div className="max-w-4xl mx-auto px-4">

        {/* Heading */}
        <h2 className="text-center font-poppins text-white text-xl md:text-4xl font-semibold mb-8 tracking-wide">
          Frequently Asked Questions
        </h2>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;

            return (
              <div key={index} className="rounded-md overflow-hidden">

                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className={`w-full flex items-center justify-between px-5 py-4 text-left font-poppins text-sm md:text-base transition
                    ${isActive ? "bg-[#BDE8F5] text-black" : "bg-white text-black"}
                  `}
                >
                  <span>{faq.question}</span>
                  <span className="text-xl font-semibold">
                    {isActive ? "−" : "+"}
                  </span>
                </button>

                {/* Answer */}
               <div
  className={`overflow-hidden transition-all duration-500 ease-in-out
    ${isActive ? "max-h-40 opacity-100" : "max-h-0 opacity-0"}
  `}
>
  <div className="bg-brandBlue px-5 py-4 text-white text-sm md:text-base leading-relaxed">
    {faq.answer}
  </div>
</div>

              </div>
            );
          })}
        </div>

     <div className="flex justify-center">
  <a
    href="#apply"
    className="inline-flex items-center gap-2 rounded-md border border-white px-6 py-3 mt-5 font-poppins text-sm md:text-base text-white hover:bg-[#092E5F] transition"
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

export default FaqSection;
