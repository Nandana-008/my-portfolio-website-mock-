import { FaReact } from "react-icons/fa";
import { BsTypescript } from "react-icons/bs";
import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaNodeJs } from "react-icons/fa";

function Skill() {
  return (
    <div className="min-h-screen px-12 py-21 flex flex-col gap-10 bg-[#10002b] md:px-12 md:py-24">
      <div className="flex flex-col gap-2 shrink-0">
        <p className="text-sm text-white">My Skills</p>
        <h1 className="text-4xl font-bold text-[#5E3BEE]">My Expertise</h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 ">
        <div className="bg-[#1a0145] border border-slate-800/50 py-6 px-5 rounded-xl flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:border-[#5E3BEE] hover:shadow-[0_10px_30px_rgba(94,59,238,0.2)] group">
          <div className="flex gap-3 items-center">
            <div className="w-12 h-12 aspect-square shrink-0 rounded-xl bg-[#5E3BEE]/10 text-[#5E3BEE] flex items-center justify-center text-2xl transition-all duration-300 group-hover:bg-[#5E3BEE] group-hover:text-white">
              <FaReact />
            </div>
            <div className="w-12 h-12 aspect-square shrink-0 rounded-xl bg-[#5E3BEE]/10 text-[#5E3BEE] flex items-center justify-center text-2xl transition-all duration-300 group-hover:bg-[#5E3BEE] group-hover:text-white">
              <BsTypescript />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#5E3BEE]">
            Typescript & React
          </p>
          <p className="text-slate-400 text-sm leading-relaxed">
            Proficient in building robust, scalable, and highly interactive user
            interfaces using React. Leveraging TypeScript to write clean,
            type-safe, and maintainable code, ensuring fewer runtime errors and
            smoother development workflows for complex frontend architectures.
          </p>
        </div>
        <div className="bg-[#1a0145] border border-slate-800/50 py-6 px-5 rounded-xl flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:border-[#5E3BEE] hover:shadow-[0_10px_30px_rgba(94,59,238,0.2)] group">
          <div className="w-12 h-12 aspect-square shrink-0 rounded-xl bg-[#5E3BEE]/10 text-[#5E3BEE] flex items-center justify-center text-2xl transition-all duration-300 group-hover:bg-[#5E3BEE] group-hover:text-white">
            <FaGithub />
          </div>
          <p className="text-2xl font-bold text-[#5E3BEE]">
            Version Control with GIT
          </p>
          <p className="text-slate-400 text-sm leading-relaxed">
            Experienced in managing source code efficiently using Git. Skilled
            in collaborative workflows, including branching strategies, merging,
            resolving conflicts, and maintaining a clean commit history to
            ensure seamless integration and deployment within development teams.
          </p>
        </div>
        <div className="bg-[#1a0145] border border-slate-800/50 py-6 px-5 rounded-xl flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:border-[#5E3BEE] hover:shadow-[0_10px_30px_rgba(94,59,238,0.2)] group">
          <div className="flex gap-3 items-center">
            <div className="w-12 h-12 aspect-square shrink-0 rounded-xl bg-[#5E3BEE]/10 text-[#5E3BEE] flex items-center justify-center text-2xl transition-all duration-300 group-hover:bg-[#5E3BEE] group-hover:text-white">
              <FaHtml5 />
            </div>
            <div className="w-12 h-12 aspect-square shrink-0 rounded-xl bg-[#5E3BEE]/10 text-[#5E3BEE] flex items-center justify-center text-2xl transition-all duration-300 group-hover:bg-[#5E3BEE] group-hover:text-white">
              <FaCss3Alt />
            </div>
          </div>
          <p className="text-2xl font-bold text-[#5E3BEE]">HTML & CSS</p>
          <p className="text-slate-400 text-sm leading-relaxed">
            Proficient in crafting clean, semantic HTML5 structure and writing
            modern, pixel-perfect implementation of visual designs using modern
            tools like Tailwind CSS. Experienced in building responsive,
            mobile-first layouts using Flexbox and Grid, while ensuring
            cross-browser compatibility, web accessibility (WCAG), and
            pixel-perfect implementation of visual designs.
          </p>
        </div>
        <div className="bg-[#1a0145] border border-slate-800/50 py-6 px-5 rounded-xl flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:border-[#5E3BEE] hover:shadow-[0_10px_30px_rgba(94,59,238,0.2)] group">
          <div className="w-12 h-12 aspect-square shrink-0 rounded-xl bg-[#5E3BEE]/10 text-[#5E3BEE] flex items-center justify-center text-2xl transition-all duration-300 group-hover:bg-[#5E3BEE] group-hover:text-white">
            <FaNodeJs />
          </div>
          <p className="text-2xl font-bold text-[#5E3BEE]">Nodejs</p>
          <p className="text-slate-400 text-sm leading-relaxed">
            Capable of building fast, scalable, and high-performance server-side
            applications. Experienced in developing secure RESTful APIs,
            managing database integrations, and handling asynchronous
            event-driven architecture to ensure smooth data processing and
            seamless communication between the backend and frontend.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Skill;
