import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

import coffeeCup from '../assets/optimized/coffee-cup.webp'
import coffeeBean from '../assets/optimized/coffee-bean.webp'

import useHeroAnimation from '../hooks/useHeroAnimation'

function Hero() {

  const heroRef = useRef(null)

  useHeroAnimation(heroRef)

  return (
    <section
      ref={heroRef}
      className="max-w-[1440px] mx-auto
                 px-6 md:px-12 lg:px-24
                 py-10
                 grid grid-cols-1 lg:grid-cols-2
                 items-center gap-12 lg:gap-8"
    >

      {/* Hero Content */}
      <div className="text-center lg:text-left">

        <p className="hero-text text-copper
                      text-xs md:text-sm
                      font-semibold tracking-[0.2em]
                      uppercase mb-6">
          Premium Artisan Coffee
        </p>

        <h1 className="hero-text font-display font-bold
                       text-[42px] sm:text-[52px]
                       md:text-7xl lg:text-[64px]
                       xl:text-[82px]
                       leading-[1.12] tracking-tight
                       text-espresso">

          Life Begins
          <br />

          With{' '}
          <span className="italic text-copper">
            Coffee.
          </span>

        </h1>

        <p className="hero-text text-muted
                      text-base md:text-lg
                      leading-relaxed mt-6
                      max-w-[540px] mx-auto lg:mx-0">

          Discover the rich aroma of freshly roasted beans,
          handcrafted with passion and brewed to make every
          moment special.

        </p>

        {/* Explore Menu Button */}
        <div className="hero-text mt-8">

          <a
            href="#menu"
            className="group inline-flex items-center gap-2
                       px-8 py-4 bg-coffee text-white
                       rounded-full font-medium
                       hover:bg-espresso hover:scale-105
                       transition-all duration-300"
          >
            Explore Menu

            <ArrowRight
              size={19}
              className="group-hover:translate-x-1
                         transition-transform duration-300"
            />

          </a>

        </div>

      </div>

      {/* Hero Visual */}
      <div className="hero-visual relative w-full
                      max-w-[540px] aspect-square mx-auto">

        {/* Background Circle */}
        <div
          className="hero-circle absolute
                     w-[84%] h-[84%]
                     bottom-[2%] right-[2%]
                     bg-[#EDE2D3] rounded-full"
        />

        {/* Coffee Cup */}
        <img
  src={coffeeCup}
  alt="Velora cappuccino with latte art"
  width={1000}
height={1000}
  fetchPriority="high"
  loading="eager"
  draggable={false}
  className="hero-cup absolute w-[88%]
             top-[3%] left-[4%] z-10
             drop-shadow-[0_25px_30px_rgba(44,24,16,0.15)]"
/>

        {/* Bean 1 */}
        <img
          src={coffeeBean}
          alt=""
          draggable={false}
          className="hero-bean absolute w-[10%]
                     top-[5%] left-[1%]
                     rotate-[-25deg] z-20"
        />

        {/* Bean 2 */}
        <img
          src={coffeeBean}
          alt=""
          draggable={false}
          className="hero-bean absolute w-[8%]
                     top-[1%] right-[7%]
                     rotate-[65deg] z-20"
        />

        {/* Bean 3 */}
        <img
          src={coffeeBean}
          alt=""
          draggable={false}
          className="hero-bean absolute w-[11%]
                     top-[55%] right-0
                     rotate-[20deg] z-20"
        />

        {/* Bean 4 */}
        <img
          src={coffeeBean}
          alt=""
          draggable={false}
          className="hero-bean absolute w-[8%]
                     bottom-[5%] left-[8%]
                     rotate-[75deg] z-20"
        />

        {/* Bean 5 */}
        <img
          src={coffeeBean}
          alt=""
          draggable={false}
          className="hero-bean absolute w-[6%]
                     bottom-0 right-[20%]
                     rotate-[40deg] z-20"
        />

      </div>

    </section>
  )
}

export default Hero