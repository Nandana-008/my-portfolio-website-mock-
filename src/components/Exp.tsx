function Exp () {
    return (
        <div className="px-12 py-21 flex flex-col gap-10 bg-[#1a0145] md:px-12 md:py-24">
            <div className="flex flex-col gap-2">
                <p className="text-sm text-white">My Experiences</p>
                <h1 className="text-4xl font-bold text-[#5E3BEE]">Work Experiences so Far</h1>
            </div>

            <div className="bg-[#10002b] py-5 px-4 rounded-2xl">
                <p className="text-2xl font-bold text-[#5E3BEE]">Vortex Media Studio</p>
                <p className="font-bold text-white">Junior Web Developer | March 2022 - May 2022</p>
                <ul className="list-disc list-inside text-slate-500">
                    <li>Assisted in building server-side logic and database integrations using Node.js.</li>
                    <li>Wrote structured and semantic HTML and CSS to build responsive landing pages for various client projects.</li>
                    <li>Learned and applied professional Git workflows, including branching and pull request processes, within a development team environment.</li>
                    <li>Participated in troubleshooting, debugging, and fixing application issues to ensure smooth deployment.</li>
                </ul>
            </div>

            <div className="bg-[#10002b] py-5 px-4 rounded-2xl">
                <p className="text-2xl font-bold text-[#5E3BEE]">Apex Digital Solutions</p>
                <p className="font-bold text-white">Frontend Developer | June 2023 – December 2024</p>
                <ul className="list-disc list-inside text-slate-500">
                    <li>Translated UI/UX design mockups into interactive, clean, and maintainable frontend code using React and HTML/CSS.</li>
                    <li>Implemented state management and component lifecycle methods to enhance user experience and website responsiveness.</li>
                    <li>Utilized Git for daily version control, participating in code reviews to maintain high-quality development standards.</li>
                    <li>Ensured cross-browser compatibility and optimized web app assets for maximum loading speed.</li>
                </ul>
            </div>

            <div className="bg-[#10002b] py-5 px-4 rounded-2xl">
                <p className="text-2xl font-bold text-[#5E3BEE]">Freelance</p>
                <p className="font-bold text-white">Full-Stack Web Developer | January 2025 – Present</p>
                <ul className="list-disc list-inside text-slate-500">
                    <li>Developed and maintained scalable web applications using React and TypeScript, improving overall frontend performance and type safety.</li>
                    <li>Built and optimized secure RESTful APIs using Node.js to handle seamless data communication between the server and the frontend.</li>
                    <li>Crafted pixel-perfect, highly responsive user interfaces from scratch using semantic HTML5 and modern CSS3 layouts.</li>
                    <li>Collaborated with cross-functional teams and managed code repositories using Git, ensuring smooth version control and clean code merges.</li>
                </ul>
            </div>
        </div>
    )
}

export default Exp