import Hero from "../components/Hero"
import Navbar from "../components/Navbar"
import About from "./About"
import Skills from "./Skills"

function Home() {
    return (
        <div id="home">
            <Navbar />

            <Hero />

            <About />

            <Skills />
        </div>
    )
}

export default Home