import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

import barista from '../assets/images/barista.webp'

import useStoryAnimation from '../hooks/useStoryAnimation'

function OurStory() {

  const storyRef = useRef(null)

  useStoryAnimation(storyRef)

  return (
    <section
      id="story"
      ref={storyRef}
      className="max-w-[1440px] mx-auto
                 px-6 md:px-12 lg:px-24
                 py-16 lg:py-28
                 grid grid-cols-1 lg:grid-cols-2
                 items-center gap-10 lg:gap-20"
    >

      {/* Story Image */}
      <div
        className="story-image relative
                   overflow-hidden rounded-[28px]
                   aspect-[6/5]"
      >

        <img
          src={barista}
          alt="Barista pouring steamed milk into a cup of coffee"
          loading="lazy"
          draggable={false}
          className="story-photo w-full h-full
                     object-cover"
        />

      </div>

      {/* Story Content */}
      <div className="story-content">

        <p
          className="story-text text-copper
                     uppercase font-semibold
                     text-xs md:text-sm
                     tracking-[0.2em] mb-5"
        >
          Our Story
        </p>

        <h2
          className="story-text font-display
                     text-espresso font-bold
                     text-[36px] md:text-5xl
                     lg:text-[52px] xl:text-[60px]
                     leading-[1.15] tracking-tight"
        >

          A Little Time

          <br />

          For{' '}

          <span className="italic text-copper">
            Good Coffee.
          </span>

        </h2>

        <p
          className="story-text mt-7 text-muted
                     text-base md:text-lg
                     leading-relaxed"
        >
          Velora began with a simple idea. Everyone
          deserves a quiet moment and a beautifully
          made cup of coffee.
        </p>

        <p
          className="story-text mt-5 text-muted
                     text-base md:text-lg
                     leading-relaxed"
        >
          From choosing our beans to pouring the final
          layer of milk, we take our time with every cup.
          Whether you're catching up with friends or enjoying
          a moment alone, there's a place for you at Velora.
        </p>

        {/* Story Button */}
        <div className="story-text mt-8">

          <a
            href="#contact"
            className="group inline-flex items-center
                       gap-2 border border-coffee
                       text-coffee font-medium
                       px-7 py-3.5 rounded-full
                       hover:bg-coffee hover:text-white
                       transition-all duration-300"
          >

            Discover Our Story

            <ArrowRight
              size={18}
              className="group-hover:translate-x-1
                         transition-transform duration-300"
            />

          </a>

        </div>

      </div>

    </section>
  )
}

export default OurStory