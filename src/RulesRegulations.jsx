
const RulesRegulations = () => {
  return (
    <section className="bg-[#fff]">
  <div className="max-w-7xl mx-auto py-8 md:py-16 px-4">
    <div className="w-full">
      <h2 className="text-4xl font-semibold mb-8 text-center">Rules and Regulations</h2>

      <div className="space-y-4">
        {[
          "Each school may register only one team consisting of two pupils.",
          "Only Grade 11 and Grade 12 pupils are eligible.",
          "Teams must compete using the same registered pupils throughout the competition.",
          "During the online exam, only the two registered pupils may consult each other.",
          "Use of mobile phones, books, internet searches, or external help is prohibited.",
          "Any violation of rules will lead to immediate disqualification.",
          "Texila American University Zambia reserves the right to verify information with schools and the Ministry of Education."
        ].map((item, index) => (
          <div
            key={index}
            className="bg-[#E5F8FF] rounded-xl px-5 py-4 flex items-center gap-4"
          >
            <span className="text-3xl font-bold text-[#1F1F1F] min-w-[48px]">
              {String(index + 1).padStart(2, "0")}.
            </span>
            <p className="text-[#333333] text-base md:text-lg font-medium leading-relaxed">
              {item}
            </p>
          </div>
        ))}
      </div>
    </div>
  </div>
</section>
  );
};

export default RulesRegulations;