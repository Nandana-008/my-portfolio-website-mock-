import { Link } from "react-router";

function Hero() {
  return (
    <div className="min-h-screen px-12 py-24 bg-gradient-to-top bg-[#10002b] grid gap-10 md:grid-cols-2 md:px-12 md:py-24">
      <div className="flex flex-col justify-center gap-6">
        <h1 className="text-sm text-white">Hey I'm Nandana Kurniawan</h1>
        <p className="text-white text-5xl font-bold">
          I build <span className="text-[#5E3BEE]">robust backend</span> systems and <span className="text-[#5E3BEE]">responsive web experiences</span>.
        </p>
        <p className="text-white">
          Specializing in React and Node.js to develop full-stack applications, powered by clean HTML/CSS layouts and efficient Git workflows.
        </p>
        <Link to="/contact">
          <button className="bg-[#5E3BEE] hover:bg-white text-white hover:text-[#5E3BEE] cursor-pointer p-4 rounded-lg w-fit">
          Get In Touch
        </button>
        </Link>
      </div>

      <div>
        <img
          className="rounded-4xl"
          src="/man laptop.avif"
          alt="profile-photo"
          width="900px"
          height="700px"
        />
      </div>
    </div>
  );
}

export default Hero;
