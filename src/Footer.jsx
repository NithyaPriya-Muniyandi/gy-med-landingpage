const Footer = () => {
  return (
    <footer className=" w-full overflow-hidden bg-[#092E5F] py-4 md:py-8">
      <a href="#apply">
    <h2 className="flex items-center justify-center text-center font-poppins text-3xl md:text-5xl mb-2 md:mb-4 font-semibold
               bg-gradient-to-b from-[#3A537F] to-[#092E5F] bg-clip-text text-transparent">
  Medicine in Guyana
</h2></a>

      <div className="text-center">
      <p className="font-poppins text-xs md:text-base text-white opacity-90">
  © {new Date().getFullYear()}. Texila American University. All Rights Reserved
</p>

      </div>

    </footer>
  )
}

export default Footer
