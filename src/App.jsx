import Navbar from './components/Navbar'
import Hero from './sections/Hero'

function App() {
  return (
    <div id="home" className="min-h-screen bg-cream">

      <Navbar />

      <main>
        <Hero />
      </main>

    </div>
  )
}

export default App