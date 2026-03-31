const Footer = () => {
  return (
    <footer className="w-full overflow-hidden bg-[#092E5F] py-6 md:py-10">
      <a href="#apply">
        <h2
          className="flex items-center justify-center text-center font-poppins text-3xl md:text-5xl mb-4 font-semibold
          bg-gradient-to-b from-[#3A537F] to-[#092E5F] bg-clip-text text-transparent"
        >
          CONTACT INFORMATION
        </h2>
      </a>

      <div className="text-center space-y-2 mb-4">
        <p className="font-poppins text-sm md:text-lg text-white opacity-90">
          For inquiries regarding the competition, please contact:
        </p>

        <p className="font-poppins text-sm md:text-base text-white opacity-90 leading-7">
          Phone: +260 973 696 884
          <br />
          +260 765 655 885
        </p>

        <p className="font-poppins text-sm md:text-base text-white opacity-90">
          Email: info@tau.edu.zm
        </p>
      </div>

      <div className="text-center">
        <p className="font-poppins text-xs md:text-base text-white opacity-90">
          © {new Date().getFullYear()}. Texila American University. All Rights Reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;