import Navbar from "../components/Navbar"
import Hero from "../components/Hero"
import MovieSection from "../components/MovieSection"

function Home() {
  return (
    <div className="bg-black min-h-screen text-white">
      <Navbar />
      <Hero />
      <MovieSection />
    </div>
  )
}

export default Home