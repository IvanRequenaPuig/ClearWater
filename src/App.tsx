import { TopBar } from './components/TopBar'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Plans } from './components/Plans'
import { Includes } from './components/Includes'
import { Chemistry } from './components/Chemistry'
import { Extras } from './components/Extras'
import { GreenRescue } from './components/GreenRescue'
import { Seasons } from './components/Seasons'
import { Reviews } from './components/Reviews'
import { Areas } from './components/Areas'
import { FinalCTA } from './components/FinalCTA'
import { Footer } from './components/Footer'
import { MobileCTA } from './components/MobileCTA'

function App() {
  return (
    <>
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <Plans />
        <Includes />
        <Chemistry />
        <Extras />
        <GreenRescue />
        <Seasons />
        <Reviews />
        <Areas />
        <FinalCTA />
      </main>
      <Footer />
      <MobileCTA />
    </>
  )
}

export default App
