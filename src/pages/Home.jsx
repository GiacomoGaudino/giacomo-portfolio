
import Hero from '../sections/Hero'
import Projects from '../sections/Projects'
import About from '../sections/About'
import Services from '../sections/Services'
import Process from '../sections/Process'
import FAQ from '../sections/FAQ'
import Contact from '../sections/Contact'

import '../styles/chromatic.css'

export default function Home() {
    return (
        <div className="chromatic-home">

            <Hero />

            <Projects />

            <About />

            <Services />

            <Process />

            <FAQ />

            <Contact />

        </div>
    )
}
