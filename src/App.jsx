import coffeeCup from './assets/images/coffee-cup.webp'

function App() {
  return (
    <main className="min-h-screen flex flex-col items-center
                     justify-center bg-cream px-6 text-center">

      <img
        src={coffeeCup}
        alt="Velora Cappuccino"
        className="w-48 md:w-64 mb-6"
      />

      <p className="text-copper text-sm font-semibold
                    tracking-[0.2em] mb-4">
        PREMIUM ARTISAN COFFEE
      </p>

      <h1 className="font-display text-5xl md:text-7xl
                     font-bold text-espresso">
        Velora<span className="text-caramel">.</span>
      </h1>

      <p className="mt-6 text-lg text-muted">
        Life Begins With Coffee.
      </p>

      <button className="mt-8 bg-coffee text-white
                         px-8 py-4 rounded-full
                         hover:bg-espresso hover:scale-105
                         transition-all duration-300">
        Discover Coffee →
      </button>

      <p className="mt-12 text-sm text-muted">
        Freshly brewed in Sri Lanka
      </p>

    </main>
  )
}

export default App