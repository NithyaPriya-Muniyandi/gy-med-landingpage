import feeDetails from "./assets/fee-details.webp";

const TuitionComparison = () => {
  return (
    <section className="w-full">
      <div className="flex flex-col md:flex-row w-full h-full">

        {/* LEFT SIDE */}
        <div className="w-full md:w-7/12 bg-[#F8F8F8] p-8 md:p-16 flex flex-col items-center">
  <h2 className="font-poppins text-xl md:text-3xl tracking-wide font-semibold text-black mb-8 max-w-2xl text-center">
    How Texila American University Tuition Compares
    With Other Medical Schools
  </h2>

  <img
    src={feeDetails}
    alt="Tuition comparison chart"
    className=""
  />

  <p className="mt-4 text-sm md:text-base text-black max-w-xl text-center">
    *Source: Individual School Websites and AAMC as of April 2025
  </p>
  <p className="mt-4 text-sm md:text-base text-black max-w-3xl text-center">
    American Association of Medical Colleges (AAMC) and respective institutional websites.
    Values listed are in United States Dollars (USD).
  </p>
</div>


        {/* RIGHT SIDE */}
     <div className="w-full md:w-5/12 bg-[#0F2854] text-white flex text-center">
  <div className="grid grid-cols-1 sm:grid-cols-2 w-full h-full">

    {/* Box 1 */}
    <div className="border border-white/20 p-6 flex flex-col justify-center">
      <h3 className="font-poppins text-3xl md:text-4xl font-semibold">
        92%
      </h3>
      <p className="mt-2 text-sm md:text-base">
        USMLE Step-1 first-time pass rate
      </p>
      <p className="text-xs opacity-80">
        (Since 2023)
      </p>
    </div>

    {/* Box 2 */}
    <div className="border border-white/20 p-6 flex flex-col justify-center">
      <h3 className="font-poppins text-3xl md:text-4xl font-semibold">
        90%
      </h3>
      <p className="mt-2 text-sm md:text-base">
        USMLE Step-2 first-time pass rate
      </p>
      <p className="text-xs opacity-80">
        (Since 2022)
      </p>
    </div>

    {/* Box 3 */}
    <div className="border border-white/20 p-6 flex flex-col justify-center">
      <h3 className="font-poppins text-3xl md:text-4xl font-semibold">
        80%
      </h3>
      <p className="mt-2 text-sm md:text-base">
        US residency placement rate
      </p>
      <p className="text-xs opacity-80">
        (Since 2015)
      </p>
    </div>

    {/* Box 4 */}
    <div className="border border-white/20 p-6 flex flex-col justify-center">
      <h3 className="font-poppins text-3xl md:text-4xl font-semibold">
        94%
      </h3>
      <p className="mt-2 text-sm md:text-base">
        Student Retention Rate
      </p>
    </div>

  </div>
</div>



      </div>
    </section>
  );
};

export default TuitionComparison;
