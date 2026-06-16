function AboutMe() {
  return (
    <div className="px-12 py-21 bg-[#1a0145] grid gap-10 items-center min-h-screen md:grid-cols-2 md:px-12 md:py-24">
      <div className="flex flex-col justify-center gap-6">
        <img
          className="rounded-4xl"
          src="/man laptop.avif"
          alt="profile-photo"
          width="900px"
          height="700px"
        />
      </div>

      <div>
        <div className="flex flex-col justify-center gap-2">
          <p className="text-white">About</p>
          <h1 className="text-4xl font-bold text-[#5E3BEE]">About Me</h1>
          <div className="text-white flex flex-col gap-6">
            <p>
              I am a passionate Full-Stack Developer dedicated to building
              high-performance, scalable, and secure web applications.
              Proficient in crafting responsive user interfaces with HTML, CSS,
              and React, combined with robust backend engineering using Node.js
              and TypeScript, I deliver complete end-to-end digital solutions.
            </p>
            <p>
              I thrive on solving complex problems, writing clean code, and
              collaborating efficiently using modern workflows like Git to bring
              impactful ideas to life. 
              <span className="font-bold">
                Let’s build something extraordinary together.
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutMe;
