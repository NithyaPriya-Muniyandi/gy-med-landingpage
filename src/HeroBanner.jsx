import { useState } from "react";
import bannerBg from "./assets/bannar-bg.webp";
import doctorImg from "./assets/doc-img-withbg.webp";
import logo from "./assets/gy-logo.webp";
import calendarIcon from "./assets/calendar.webp";
import menuIcon from "./assets/menu.webp";
import submitarrow from "./assets/submit-arrow.webp";

const HeroBanner = () => {

  // ✅ Hooks MUST be inside component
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
    from-[#003583]
    via-[#0078BB]
    to-[#66B8D9]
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

            <h1 className="font-poppins text-3xl md:text-6xl font-semibold
                           leading-tight md:leading-[1.15]
                           text-[#FBF38B]
                           drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]">
              Study Medicine <br />
              in Guyana and <br />
              Practice in the USA
            </h1>

            <a href="#apply">
              <div className="relative mt-6 md:mt-8 inline-flex items-center gap-3 py-3 md:py-5 pr-4 text-white">
                <span className="absolute top-0 left-0 w-full h-[2px]
                  bg-gradient-to-r from-[#F8E71D]/0 via-[#F8E71D] to-[#F8E71D]/0" />
                <img src={calendarIcon} alt="calendarIcon" className="w-8 h-8" />
                <p className="font-poppins text-base md:text-2xl">
                  Admissions open for March 2026
                </p>
                <span className="absolute bottom-0 left-0 w-full h-[2px]
                  bg-gradient-to-r from-[#F8E71D]/0 via-[#F8E71D] to-[#F8E71D]/0" />
              </div>
            </a>
          </div>

          {/* DOCTOR */}
      <div className="lg:col-span-4 flex justify-center items-end">
    <img
      src={doctorImg}
      alt="Doctor"
      className="w-full max-w-xs  md:hidden"
    />
  </div>

          {/* FORM */}
          <div className="lg:col-span-3" id="apply">
           <div
    className="
      relative
      z-10
      bg-[#0F3F8F]/90
      md:-ml-20
      p-6
      text-white
      shadow-xl
      border border-white
      rounded-tl-3xl
      rounded-br-3xl
      rounded-tr-none
      rounded-bl-none
    "
  >

              <div className="flex items-center justify-center gap-5 mb-4">
                <img src={menuIcon} className="scale-x-[-1]" alt="Menu Icon" />
                <h3 className="font-poppins text-2xl font-medium tracking-wide">
                  Get More Info
                </h3>
                <img src={menuIcon} alt="Menu Icon" />
              </div>
 <form 
              onSubmit={handleSubmit}
              action="https://apply.tauedu.org/lp/send_data_via_api_v4_react.php"
              method="post"
           
            >

              <div className="space-y-3 text-sm md:text-base text-black">
             <input
  type="text"
  name="name"
  placeholder="Name*"
  required
  inputMode="text"
  autoComplete="name"
  onInput={(e) => {
    e.currentTarget.value = e.currentTarget.value
      .replace(/[^A-Za-z\s]/g, "")
      .replace(/\s{2,}/g, " ")
      .replace(/\b\w/g, (c) => c.toUpperCase());
  }}
  className={`w-full border border-[#666666] px-3 py-1 text-black`}
/>


               <input
  type="email"
  name="email"
  placeholder="Email*"
  required
  autoComplete="email"
  className="w-full border border-[#666666] px-3 py-1"
/>

              <select
  name="country_code"
  required
  defaultValue=""
  className="w-full border border-[#666666] px-3 py-1 text-black"
>
  <option value="" disabled>
    Select Country*
  </option>

  {country_name.map((country) => (
    <option key={country.id} value={country.name}>
      {country.name}
    </option>
  ))}
</select>



<input
  name="contact"
  type="tel"
  required
  placeholder="Contact Number*"
  value={contact}
  onChange={(e) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setContact(value);
    if (sameAsContact) setWhatsapp(value);
  }}
  inputMode="numeric"
  pattern="[0-9]{7,15}"
  minLength={7}
  maxLength={15}
  title="Contact number must be between 7 and 15 digits"
  autoComplete="tel"
  className="w-full border border-[#666666] px-3 py-1"
/>


              <input
  name="referral_whatsapp"
  type="tel"
  required
  placeholder="WhatsApp Number*"
  value={whatsapp}
  onChange={(e) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    setWhatsapp(value);
  }}
  inputMode="numeric"
  pattern="[0-9]{7,15}"
  minLength={7}
  maxLength={15}
  title="WhatsApp number must be between 7 and 15 digits"
  autoComplete="tel"
  className="w-full border border-[#666666] px-3 py-1"
/>

                <label className="flex items-center gap-2 text-sm text-white">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      setSameAsContact(e.target.checked);
                      if (e.target.checked) setWhatsapp(contact);
                    }}
                  />
                  Same as Contact Number
                </label>

              <select
  name="qualification"
  required
  defaultValue=""
  className="w-full border border-[#666666] px-3 py-1 text-black"
>
  <option value="" selected disabled>
    Interested Intake *
  </option>
 <option value="March 2026">March 2026</option>
  <option value="September 2026">September 2026</option>
</select>


               <div
  className="g-recaptcha"
  data-sitekey="6Lei3IcfAAAAAMN9kfexwW8m7NGMVsO7QXQ4L-Sq"
/>


<label className="flex items-start gap-2 text-xs text-white">
  <input
    type="checkbox"
    checked={accepted}
    onChange={(e) => setAccepted(e.target.checked)}
    required
    className="mt-1"
  />
  <span>
    I agree with Texila’s{" "}
    <a
      href="https://tauedu.org/terms-and-conditions/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-yellow-300 hover:text-yellow-500 transition"
    >
      Terms of Service
    </a>{" "}
    and{" "}
    <a
      href="https://tauedu.org/privacy-policy/"
      target="_blank"
      rel="noopener noreferrer"
      className="text-yellow-300 hover:text-yellow-500 transition leading-5 "
    >
      Privacy Policy
    </a>{" "}
    and provide my consent to receive marketing communications from Texila American University.
  </span>
</label>

                <input type="hidden" name="url" value={currentUrl} />
                <input type="hidden" name="campaign_name_custom" value={params.get("campaign_name_custom") || ""} />
                <input type="hidden" name="lead_source" value={params.get("lead_source") || ""} />
                <input type="hidden" name="netcore_activity_source" value={params.get("netcore_activity_source") || ""} />
                <input type="hidden" name="utm_term" value={params.get("utm_term") || ""} />
                <input id="device_type" type="hidden" value="" name="device_type" />
                <input id="session_duration" type="hidden" value="" name="session_duration" />
                <input id="scroll_percent" type="hidden" value="" name="scroll_percent" />
                <input id="country" type="hidden" value="" name="country" />
                <input id="city" type="hidden" value="" name="city" />
                <input type="hidden" name="campus" value="Guyana" />
                <input type="hidden" name="flag" value="1" />
                <input type="hidden" name="ipadd" value="" />
                <input type="hidden" name="ProspectID" />
                <input type="hidden" name="capcha_check1" id="capcha_check1" />
                <input type="hidden" name="page" value="landng_pages_form_submit_send_data_api" />
                <input type="hidden" name="option" value="landng_pages_data_store_leadsquared" />
                <input type="hidden" name="send_mail_applicant" value="yes" />
                <input type="hidden" name="store_leadsquared_lead" value="yes" />
                <input type="hidden" name="send_sms_applicant" value="yes" />
                <input type="hidden" name="thank_you_v2_link" value="https://apply.tauedu.org/gy/thank-you/guyana-doctor-of-medicine" />
                <input type="hidden" name="program" value="Health Professions Foundation Programme" />
                <input type="hidden" name="form_name" value="gy-medicine" />
                <input type="hidden" name="flag" value="1" />
                <input type="hidden" name="program" value="Doctor of Medicine"/>
                <input type="hidden" name="program_category" value="College of Medicine" />
                <input type="hidden" name="program_level" value="Bachelor" />
                <input type="hidden" name="type_of_contact" value="Lead Acquisition" />
                <input type="hidden" name="utm_source" value="" />
                <input type="hidden" name="utm_medium" value="Google Ads" />
                <input type="hidden" name="utm_module" value="Enquiry form" />
                <input type="hidden" name="utm_campaign" value="" />
                <input type="hidden" name="no_captcha" value="yes" />
               <button
  type="submit"
  className="
    px-5 py-3 !mt-4
    bg-[#089B1E]
    text-white
    border border-white
    rounded-md
    text-base tracking-wide
    transition-all duration-300
    hover:bg-gradient-to-r
    hover:from-[#089B1E]
    hover:to-[#056F14]
    hover:-translate-y-[1px]
    hover:shadow-lg
  "
>

                  Start your Journey <img src={submitarrow} alt="Submit" className="inline-block ml-2" />
                </button>
              </div>
            </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroBanner;


const country_name = [
   { id: 1, name: "Afghanistan (+93)", parent_id: 0 },
  { id: 2, name: "Albania (+355)", parent_id: 0 },
  { id: 3, name: "Algeria (+213)", parent_id: 0 },
  { id: 4, name: "American Samoa (+1-684)", parent_id: 0 },
  { id: 5, name: "Andorra (+376)", parent_id: 0 },
  { id: 6, name: "Angola (+244)", parent_id: 0 },
  { id: 7, name: "Anguilla (+1-264)", parent_id: 0 },
  { id: 8, name: "Antarctica (+672)", parent_id: 0 },
  { id: 9, name: "Argentina (+54)", parent_id: 0 },
  { id: 10, name: "Armenia (+374)", parent_id: 0 },
  { id: 11, name: "Aruba (+297)", parent_id: 0 },
  { id: 12, name: "Australia (+61)", parent_id: 0 },
  { id: 13, name: "Austria (+43)", parent_id: 0 },
  { id: 14, name: "Azerbaijan (+994)", parent_id: 0 },
  { id: 15, name: "Bahamas (+1-242)", parent_id: 0 },
  { id: 16, name: "Bahrain (+973)", parent_id: 0 },
  { id: 17, name: "Bangladesh (+880)", parent_id: 0 },
  { id: 18, name: "Barbados (+1-246)", parent_id: 0 },
  { id: 19, name: "Belarus (+375)", parent_id: 0 },
  { id: 20, name: "Belgium (+32)", parent_id: 0 },
  { id: 21, name: "Belize (+501)", parent_id: 0 },
  { id: 22, name: "Benin (+229)", parent_id: 0 },
  { id: 23, name: "Bermuda (+1-441)", parent_id: 0 },
  { id: 24, name: "Bhutan (+975)", parent_id: 0 },
  { id: 25, name: "Bolivia (+591)", parent_id: 0 },
  { id: 26, name: "Bosnia and Herzegovina (+387)", parent_id: 0 },
  { id: 27, name: "Botswana (+267)", parent_id: 0 },
  { id: 28, name: "Brazil (+55)", parent_id: 0 },
  { id: 29, name: "British Indian Ocean Territory (+246)", parent_id: 0 },
  { id: 30, name: "Bulgaria (+359)", parent_id: 0 },
  { id: 31, name: "Burkina Faso (+226)", parent_id: 0 },
  { id: 32, name: "Burundi (+257)", parent_id: 0 },
  { id: 33, name: "Cambodia (+855)", parent_id: 0 },
  { id: 34, name: "Cameroon (+237)", parent_id: 0 },
  { id: 35, name: "Canada (+1)", parent_id: 0 },
  { id: 36, name: "Cape Verde (+238)", parent_id: 0 },
  { id: 37, name: "Cayman Islands (+1-345)", parent_id: 0 },
  { id: 38, name: "Central African Republic (+236)", parent_id: 0 },
  { id: 39, name: "Chad (+235)", parent_id: 0 },
  { id: 40, name: "Chile (+56)", parent_id: 0 },
  { id: 41, name: "China (+86)", parent_id: 0 },
  { id: 42, name: "Christmas Island (+61)", parent_id: 0 },
  { id: 43, name: "Colombia (+57)", parent_id: 0 },
  { id: 44, name: "Comoros (+269)", parent_id: 0 },
  { id: 45, name: "Cook Islands (+682)", parent_id: 0 },
  { id: 46, name: "Costa Rica (+506)", parent_id: 0 },
  { id: 47, name: "Croatia (+385)", parent_id: 0 },
  { id: 48, name: "Cuba (+53)", parent_id: 0 },
  { id: 49, name: "Cyprus (+357)", parent_id: 0 },
  { id: 50, name: "Czech Republic (+420)", parent_id: 0 },
  { id: 51, name: "Denmark (+45)", parent_id: 0 },
  { id: 52, name: "Djibouti (+253)", parent_id: 0 },
  { id: 53, name: "Dominica (+1-767)", parent_id: 0 },
  { id: 54, name: "Dominican Republic (+1-809)", parent_id: 0 },
  { id: 55, name: "Democratic Republic of the Congo (+243)", parent_id: 0 },
  { id: 56, name: "East Timor (+670)", parent_id: 0 },
  { id: 57, name: "Ecuador (+593)", parent_id: 0 },
  { id: 58, name: "Egypt (+20)", parent_id: 0 },
  { id: 59, name: "El Salvador (+503)", parent_id: 0 },
  { id: 60, name: "Equatorial Guinea (+240)", parent_id: 0 },
  { id: 61, name: "Eritrea (+291)", parent_id: 0 },
  { id: 62, name: "Estonia (+372)", parent_id: 0 },
  { id: 63, name: "Ethiopia (+251)", parent_id: 0 },
  { id: 64, name: "Faroe Islands (+298)", parent_id: 0 },
  { id: 65, name: "Fiji (+679)", parent_id: 0 },
  { id: 66, name: "Finland (+358)", parent_id: 0 },
  { id: 67, name: "France (+33)", parent_id: 0 },
  { id: 68, name: "French Polynesia (+689)", parent_id: 0 },
  { id: 69, name: "Gabon (+241)", parent_id: 0 },
  { id: 70, name: "Gambia (+220)", parent_id: 0 },
  { id: 71, name: "Georgia (+995)", parent_id: 0 },
  { id: 72, name: "Germany (+49)", parent_id: 0 },
  { id: 73, name: "Ghana (+233)", parent_id: 0 },
  { id: 74, name: "Gibraltar (+350)", parent_id: 0 },
  { id: 75, name: "Greece (+30)", parent_id: 0 },
  { id: 76, name: "Greenland (+299)", parent_id: 0 },
  { id: 77, name: "Grenada (+1-473)", parent_id: 0 },
  { id: 78, name: "Guam (+1-671)", parent_id: 0 },
  { id: 79, name: "Guatemala (+502)", parent_id: 0 },
  { id: 80, name: "Guernsey (+44-1481)", parent_id: 0 },
  { id: 81, name: "Guinea (+224)", parent_id: 0 },
  { id: 82, name: "Guinea-Bissau (+245)", parent_id: 0 },
  { id: 84, name: "Haiti (+509)", parent_id: 0 },
  { id: 85, name: "Honduras (+504)", parent_id: 0 },
  { id: 86, name: "Hong Kong (+852)", parent_id: 0 },
  { id: 87, name: "Hungary (+36)", parent_id: 0 },
  { id: 88, name: "Iceland (+354)", parent_id: 0 },
  { id: 89, name: "India (+91)", parent_id: 0 },
  { id: 90, name: "Indonesia (+62)", parent_id: 0 },
  { id: 91, name: "Iraq (+964)", parent_id: 0 },
  { id: 92, name: "Ireland (+353)", parent_id: 0 },
  { id: 93, name: "Israel (+972)", parent_id: 0 },
  { id: 94, name: "Italy (+39)", parent_id: 0 },
  { id: 95, name: "Jamaica (+1-876)", parent_id: 0 },
  { id: 96, name: "Japan (+81)", parent_id: 0 },
  { id: 97, name: "Jersey (+44-1534)", parent_id: 0 },
  { id: 98, name: "Jordan (+962)", parent_id: 0 },
  { id: 99, name: "Kazakhstan (+7)", parent_id: 0 },
  { id: 100, name: "Kenya (+254)", parent_id: 0 },
  { id: 101, name: "Kiribati (+686)", parent_id: 0 },
{ id: 102, name: "Kosovo (+383)", parent_id: 0 },
{ id: 103, name: "Kuwait (+965)", parent_id: 0 },
{ id: 104, name: "Kyrgyzstan (+996)", parent_id: 0 },
{ id: 105, name: "Latvia (+371)", parent_id: 0 },
{ id: 106, name: "Lebanon (+961)", parent_id: 0 },
{ id: 107, name: "Lesotho (+266)", parent_id: 0 },
{ id: 108, name: "Liberia (+231)", parent_id: 0 },
{ id: 109, name: "Libya (+218)", parent_id: 0 },
{ id: 110, name: "Liechtenstein (+423)", parent_id: 0 },
{ id: 111, name: "Lithuania (+370)", parent_id: 0 },
{ id: 112, name: "Luxembourg (+352)", parent_id: 0 },
{ id: 113, name: "Madagascar (+261)", parent_id: 0 },
{ id: 114, name: "Malawi (+265)", parent_id: 0 },
{ id: 115, name: "Malaysia (+60)", parent_id: 0 },
{ id: 116, name: "Maldives (+960)", parent_id: 0 },
{ id: 117, name: "Mali (+223)", parent_id: 0 },
{ id: 118, name: "Malta (+356)", parent_id: 0 },
{ id: 119, name: "Marshall Islands (+692)", parent_id: 0 },
{ id: 120, name: "Mauritania (+222)", parent_id: 0 },
{ id: 121, name: "Mauritius (+230)", parent_id: 0 },
{ id: 122, name: "Mayotte (+262)", parent_id: 0 },
{ id: 123, name: "Mexico (+52)", parent_id: 0 },
{ id: 124, name: "Monaco (+377)", parent_id: 0 },
{ id: 125, name: "Mongolia (+976)", parent_id: 0 },
{ id: 126, name: "Montenegro (+382)", parent_id: 0 },
{ id: 127, name: "Montserrat (+1-664)", parent_id: 0 },
{ id: 128, name: "Morocco (+212)", parent_id: 0 },
{ id: 129, name: "Mozambique (+258)", parent_id: 0 },
{ id: 130, name: "Namibia (+264)", parent_id: 0 },
{ id: 131, name: "Nauru (+674)", parent_id: 0 },
{ id: 132, name: "Nepal (+977)", parent_id: 0 },
{ id: 133, name: "Netherlands (+31)", parent_id: 0 },
{ id: 134, name: "New Caledonia (+687)", parent_id: 0 },
{ id: 135, name: "New Zealand (+64)", parent_id: 0 },
{ id: 136, name: "Nicaragua (+505)", parent_id: 0 },
{ id: 137, name: "Niger (+227)", parent_id: 0 },
{ id: 138, name: "Nigeria (+234)", parent_id: 0 },
{ id: 139, name: "Niue (+683)", parent_id: 0 },
{ id: 140, name: "Northern Mariana Islands (+1-670)", parent_id: 0 },
{ id: 141, name: "Norway (+47)", parent_id: 0 },
{ id: 142, name: "Oman (+968)", parent_id: 0 },
{ id: 143, name: "Pakistan (+92)", parent_id: 0 },
{ id: 144, name: "Palau (+680)", parent_id: 0 },
{ id: 145, name: "Panama (+507)", parent_id: 0 },
{ id: 146, name: "Papua New Guinea (+675)", parent_id: 0 },
{ id: 147, name: "Paraguay (+595)", parent_id: 0 },
{ id: 148, name: "Peru (+51)", parent_id: 0 },
{ id: 149, name: "Philippines (+63)", parent_id: 0 },
{ id: 150, name: "Pitcairn (+64)", parent_id: 0 },
{ id: 151, name: "Poland (+48)", parent_id: 0 },
{ id: 152, name: "Portugal (+351)", parent_id: 0 },
{ id: 153, name: "Puerto Rico (+1-787)", parent_id: 0 },
{ id: 154, name: "Qatar (+974)", parent_id: 0 },
{ id: 155, name: "Romania (+40)", parent_id: 0 },
{ id: 156, name: "Rwanda (+250)", parent_id: 0 },
{ id: 157, name: "Saint Pierre and Miquelon (+508)", parent_id: 0 },
{ id: 158, name: "Samoa (+685)", parent_id: 0 },
{ id: 159, name: "San Marino (+378)", parent_id: 0 },
{ id: 160, name: "Saudi Arabia (+966)", parent_id: 0 },
{ id: 161, name: "Senegal (+221)", parent_id: 0 },
{ id: 162, name: "Serbia (+381)", parent_id: 0 },
{ id: 163, name: "Seychelles (+248)", parent_id: 0 },
{ id: 164, name: "Sierra Leone (+232)", parent_id: 0 },
{ id: 165, name: "Singapore (+65)", parent_id: 0 },
{ id: 166, name: "Slovakia (+421)", parent_id: 0 },
{ id: 167, name: "Slovenia (+386)", parent_id: 0 },
{ id: 168, name: "Solomon Islands (+677)", parent_id: 0 },
{ id: 169, name: "Somalia (+252)", parent_id: 0 },
{ id: 170, name: "South Africa (+27)", parent_id: 0 },
{ id: 171, name: "South Sudan (+211)", parent_id: 0 },
{ id: 172, name: "Spain (+34)", parent_id: 0 },
{ id: 173, name: "Sri Lanka (+94)", parent_id: 0 },
{ id: 174, name: "Sudan (+249)", parent_id: 0 },
{ id: 175, name: "Suriname (+597)", parent_id: 0 },
{ id: 176, name: "Svalbard and Jan Mayen (+47)", parent_id: 0 },
{ id: 177, name: "Swaziland (+268)", parent_id: 0 },
{ id: 178, name: "Sweden (+46)", parent_id: 0 },
{ id: 179, name: "Switzerland (+41)", parent_id: 0 },
{ id: 180, name: "Syria (+963)", parent_id: 0 },
{ id: 181, name: "Taiwan (+886)", parent_id: 0 },
{ id: 182, name: "Tajikistan (+992)", parent_id: 0 },
{ id: 183, name: "Tanzania (+255)", parent_id: 0 },
{ id: 184, name: "Thailand (+66)", parent_id: 0 },
{ id: 185, name: "Togo (+228)", parent_id: 0 },
{ id: 186, name: "Tokelau (+690)", parent_id: 0 },
{ id: 187, name: "Tonga (+676)", parent_id: 0 },
{ id: 188, name: "Trinidad and Tobago (+1-868)", parent_id: 0 },
{ id: 189, name: "Tunisia (+216)", parent_id: 0 },
{ id: 190, name: "Turkey (+90)", parent_id: 0 },
{ id: 191, name: "Turkmenistan (+993)", parent_id: 0 },
{ id: 192, name: "Turks and Caicos Islands (+1-649)", parent_id: 0 },
{ id: 193, name: "Tuvalu (+688)", parent_id: 0 },
{ id: 194, name: "Uganda (+256)", parent_id: 0 },
{ id: 195, name: "Ukraine (+380)", parent_id: 0 },
{ id: 196, name: "United Arab Emirates (+971)", parent_id: 0 },
{ id: 197, name: "United States (+1)", parent_id: 0 },
{ id: 198, name: "Uruguay (+598)", parent_id: 0 },
{ id: 199, name: "Uzbekistan (+998)", parent_id: 0 },
{ id: 200, name: "Vanuatu (+678)", parent_id: 0 },
{ id: 201, name: "Venezuela (+58)", parent_id: 0 },
{ id: 202, name: "Wallis and Futuna (+681)", parent_id: 0 },
{ id: 203, name: "Western Sahara (+212)", parent_id: 0 },
{ id: 204, name: "Yemen (+967)", parent_id: 0 },
{ id: 205, name: "Zambia (+260)", parent_id: 0 },
{ id: 206, name: "Zimbabwe (+263)", parent_id: 0 }
]


