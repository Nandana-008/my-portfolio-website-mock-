 import { useState } from "react";
 import { Link } from "react-router";
 import { HiMenu } from "react-icons/hi";
 import { IoClose } from "react-icons/io5";

 function Navbar() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className="sticky top-0 z-50 flex justify-between items-center py-6 px-12 bg-[#260166]">
      <h1 className="text-4xl font-bold text-white">NanDev</h1>

      <div className="hidden gap-8 cursor-pointer md:flex">
        <Link className="hover:text-[#5E3BEE] text-white" to="/">Home</Link>
        <Link className="hover:text-[#5E3BEE] text-white" to="/portfolio">Portfolio</Link>
        <Link className="hover:text-[#5E3BEE] text-white" to="/experience">Experiences</Link>
        <Link className="hover:text-[#5E3BEE] text-white" to="/testimonial">Testimonials</Link>
      </div>

      <Link to="/contact">
        <button className="hidden border border-[#5E3BEE] text-[#5E3BEE] p-4 rounded-lg hover:bg-[#5E3BEE] hover:text-white cursor-pointer md:block">
        Contact me
      </button>
      </Link>

      <button onClick={toggleMenu} className="text-3xl cursor-pointer md:hidden text-white">{isOpen? <IoClose /> : <HiMenu />}</button>

      <div 
      className={`absolute top-full left-0 w-full bg-[#260166] border-t border-purple-900/40 p-6 flex flex-col gap-5 shadow-xl md:hidden transition-all duration-300 ease-in-out
      ${isOpen ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-2"}`}>
        <Link onClick={toggleMenu} className="text-white hover:text-[#5E3BEE] text-lg border-b border-purple-900/20 pb-2" to="/">Home</Link>
        <Link onClick={toggleMenu} className="text-white hover:text-[#5E3BEE] text-lg border-b border-purple-900/20 pb-2" to="/portfolio">Portfolio</Link>
        <Link onClick={toggleMenu} className="text-white hover:text-[#5E3BEE] text-lg border-b border-purple-900/20 pb-2" to="/experience">Experiences</Link>
        <Link onClick={toggleMenu} className="text-white hover:text-[#5E3BEE] text-lg border-b border-purple-900/20 pb-2" to="/testimonial">Testimonials</Link>

        <Link onClick={toggleMenu} to="/contact" className="mt-2">
          <button className="w-full border-[#5E3BEE] text-[#5E3BEE] py-3 rounded-lg bg-[#1a0145] hover:bg-[#5E3BEE] hover:text-white transition-all">
            Contact Me
          </button>
        </Link>
      </div>
    </div>
  );
}

export default Navbar;
