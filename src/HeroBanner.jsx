import { useState } from "react";
import bannerBg from "./assets/bannar-bg.webp";
import doctorImg from "./assets/student-mobile.webp";
import logo from "./assets/zm-logo.webp";



const HeroBanner = () => {

  const [accepted, setAccepted] = useState(true);
  const [errors, setErrors] = useState({});
  const [contact, setContact] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [sameAsContact, setSameAsContact] = useState(false);

  const currentUrl = window.location.href;
  const params = new URLSearchParams(window.location.search);

  const validate = (data) => {
    const errs = {};
    if (!data.get("name")) errs.name = true;

    const email = data.get("email");
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = true;

    if (!data.get("country_code")) errs.country_code = true;
    if (!data.get("contact")) errs.contact = true;
    if (!data.get("referral_whatsapp")) errs.whatsapp = true;
    if (!data.get("qualification")) errs.qualification = true;

    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const errs = validate(data);

    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setErrors({});
    e.currentTarget.submit();
  };

  return (
<section
  className="
    relative
    w-full
    overflow-hidden
    min-h-[520px]
    md:min-h-[700px]
    bg-gradient-to-b
    from-[#202162]
    via-[#202162]
    to-[#202162]
    md:bg-none
  "
>
  {/* Desktop background image */}
  <div
    className="absolute inset-0 hidden md:block bg-cover bg-center -z-10"
    style={{ backgroundImage: `url(${bannerBg})` }}
  />

      <img
  src={logo}
  alt="TAU Guyana"
  className="
    absolute
    top-6
    left-1/2
    -translate-x-1/2
    md:left-10
    md:translate-x-0
    md:top-8
    w-36
    md:w-40
    z-20
  "
/>


      <div className="max-w-full mx-auto md:px-20 md:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center md:gap-8">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-5 z-10 px-6 md:px-0 text-center md:text-left
                          flex flex-col items-center md:items-start mt-[6rem] md:mt-0">

            <h1 className="font-poppins text-3xl md:text-6xl mt-4 md:mt-52 font-semibold
                           leading-tight md:leading-[1.15]
                           text-[#fff]
                           drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]">
              TEXILA NATIONAL QUIZ COMPETITION - 2026 
            </h1>

            <a href="#apply-form">
              <div className="relative mt-6 md:mt-8 inline-flex items-center gap-3 py-3 md:py-5 pr-4 text-white">
                <span className="absolute top-0 left-0 w-full h-[2px]
                  bg-gradient-to-r from-[#F8E71D]/0 via-[#F8E71D] to-[#F8E71D]/0" />
                {/*<img src={calendarIcon} alt="calendarIcon" className="w-8 h-8" />*/}
                <p className="font-poppins text-base md:text-2xl">
                  Theme: Battle for Best Minds
                </p>
                <span className="absolute bottom-0 left-0 w-full h-[2px]
                  bg-gradient-to-r from-[#F8E71D]/0 via-[#F8E71D] to-[#F8E71D]/0" />
              </div>
            </a>
          </div>

          {/* DOCTOR */}
      <div className="block md:hidden lg:col-span-4 flex justify-center items-end">
  <img
    src={doctorImg}
    alt="Doctor"
    className="w-full"
  />
</div>

      

        </div>
      </div>
    </section>
  );
};

export default HeroBanner;





