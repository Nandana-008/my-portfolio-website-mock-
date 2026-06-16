function Porto () {
    return(
        <div className="px-12 py-21 flex flex-col gap-10 bg-[#1a0145] md:px-12 md:py-24">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                    <p className="text-sm text-white">Recent Projects</p>
                    <h1 className="text-4xl font-bold text-[#5E3BEE]">My Portfolio</h1>
                </div>
                <button className="bg-[#5E3BEE] hover:bg-white text-white hover:text-[#5E3BEE] cursor-pointer p-4 rounded-lg w-fit">
                    Visit my GitHub
                </button>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                <div className="bg-[#10002b] border border-slate-800/50 py-6 px-5 rounded-xl flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:border-[#5E3BEE] hover:shadow-[0_10px_30px_rgba(94,59,238,0.2)]">
                    <img className="rounded-xl" src="go-furniture.png" alt="gofurniture" width="400px" height="400px"/>
                    <div className="flex flex-col justify-between items-start gap-2 py-5 px-4">
                        <p className="text-2xl font-bold text-[#5E3BEE]">Go Furniture</p>
                        <p className="text-white">A full-stack e-commerce platform for modern furniture shopping. Built using React and TypeScript for a responsive user experience, and powered by a Node.js backend to handle secure product transactions, user authentication, and real-time inventory updates.</p>
                        <p className="text-xs text-slate-500">Tech Stack: React, TypeScript, Node.Js, Express, MongoDB, CSS3</p>
                        <button className="text-[#5E3BEE] underline hover:text-white cursor-pointer">View in dribble</button>
                    </div>
                </div>

                <div className="bg-[#10002b] border border-slate-800/50 py-6 px-5 rounded-xl flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:border-[#5E3BEE] hover:shadow-[0_10px_30px_rgba(94,59,238,0.2)]">
                    <img className="rounded-xl" src="dashboard-app.png" alt="dashboard" width="400px" height="400px" />
                    <div className="flex flex-col justify-between items-start gap-2 py-5 px-4">
                        <p className="text-2xl font-bold text-[#5E3BEE]">App Dashboard</p>
                        <p className="text-white">A high-performance admin dashboard designed to visualize complex business metrics. Developed with dynamic React components and styled using modern HTML/CSS layouts. It features secure API integrations via Node.js to fetch and display real-time user statistics and data analytics.</p>
                        <p className="text-xs text-slate-500">Tech Stack: React, JavaScript, Node.Js, RESTFul API, HTML5, Tailwind CSS</p>
                        <button className="text-[#5E3BEE] underline hover:text-white cursor-pointer">View in dribble</button>
                    </div>
                </div>

                <div className="bg-[#10002b] border border-slate-800/50 py-6 px-5 rounded-xl flex flex-col gap-3 transition-all duration-300 hover:-translate-y-2 hover:border-[#5E3BEE] hover:shadow-[0_10px_30px_rgba(94,59,238,0.2)]">
                    <img className="rounded-xl" src="weather-app.png" alt="weather-app" width="400px" height="400px" />
                    <div className="flex flex-col justify-between items-start gap-2 py-5 px-4">
                        <p className="text-2xl font-bold text-[#5E3BEE]">Weather app</p>
                        <p className="text-white">A lightweight, responsive weather forecasting application. Built with React and semantic HTML/CSS to fetch and display live weather data from global APIs based on user location. Developed using strict TypeScript to ensure bug-free data mapping and accurate forecast rendering.</p>
                        <p className="text-xs text-slate-500">Tech Stack: React, TypeScript, Third-Party API, HTML5, CSS Grid/Flexbox</p>
                        <button className="text-[#5E3BEE] underline hover:text-white cursor-pointer">View in dribble</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Porto