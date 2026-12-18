import { ArrowRight } from 'lucide-react'
import coffeeCup from '../assets/images/coffee-cup.webp'
import coffeeBean from '../assets/images/coffee-bean.webp'

function Hero() {
  return (
    <section
      className="max-w-[1440px] mx-auto
                 px-6 md:px-12 lg:px-24
                 py-10 lg:py-10
                 grid grid-cols-1 lg:grid-cols-2
                 items-center gap-12 lg:gap-8"
    >

      {/* Left Side - Hero Content */}
      <div className="text-center lg:text-left">

        <p className="text-copper text-xs md:text-sm
                      font-semibold tracking-[0.2em]
                      uppercase mb-6">
          Premium Artisan Coffee
        </p>

        <h1 className="font-display font-bold
                       text-[42px] sm:text-[52px] md:text-7xl
lg:text-[64px] xl:text-[82px]
                       leading-[1.12] tracking-tight
                       text-espresso">

          Life Begins
          <br />

          With{' '}
          <span className="italic text-copper">
            Coffee.
          </span>

        </h1>

        <p className="text-muted text-base md:text-lg
                      leading-relaxed mt-6
                      max-w-[540px] mx-auto lg:mx-0">

          Discover the rich aroma of freshly roasted beans,
          handcrafted with passion and brewed to make every
          moment special.

        </p>

        <a
          href="#menu"
          className="inline-flex items-center gap-2
                     mt-8 px-8 py-4
                     bg-coffee text-white
                     rounded-full font-medium
                     hover:bg-espresso hover:scale-105
                     transition-all duration-300"
        >
          Explore Menu
          <ArrowRight size={19} />
        </a>

      </div>

      {/* Right Side - Coffee Visual */}
      <div className="relative w-full max-w-[540px]
                      aspect-square mx-auto">

        {/* Background Circle */}
        <div
          className="absolute w-[84%] h-[84%]
                     bottom-[2%] right-[2%]
                     bg-[#EDE2D3] rounded-full"
        />

        {/* Coffee Cup */}
        <img
          src={coffeeCup}
          alt="Velora artisan cappuccino with latte art"
          className="absolute w-[88%]
                     top-[3%] left-[4%]
                     z-10
                     drop-shadow-[0_25px_30px_rgba(44,24,16,0.15)]"
        />

        {/* Coffee Bean 1 */}
        <img
          src={coffeeBean}
          alt=""
          className="absolute w-[10%]
                     top-[5%] left-[1%]
                     rotate-[-25deg] z-20"
        />

        {/* Coffee Bean 2 */}
        <img
          src={coffeeBean}
          alt=""
          className="absolute w-[8%]
                     top-[1%] right-[7%]
                     rotate-[65deg] z-20"
        />

        {/* Coffee Bean 3 */}
        <img
          src={coffeeBean}
          alt=""
          className="absolute w-[11%]
                     top-[55%] right-0
                     rotate-[20deg] z-20"
        />

        {/* Coffee Bean 4 */}
        <img
          src={coffeeBean}
          alt=""
          className="absolute w-[8%]
                     bottom-[5%] left-[8%]
                     rotate-[75deg] z-20"
        />

        {/* Coffee Bean 5 */}
        <img
          src={coffeeBean}
          alt=""
          className="absolute w-[6%]
                     bottom-0 right-[20%]
                     rotate-[40deg] z-20"
        />

      </div>

    </section>
  )
}

export default Hero