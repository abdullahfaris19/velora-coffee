import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function useStoryAnimation(container) {

  useGSAP(() => {

    const mm = gsap.matchMedia()

    const section = container.current

    const imageWrapper = section.querySelector('.story-image')
    const image = section.querySelector('.story-photo')
    const content = section.querySelector('.story-content')
    const texts = section.querySelectorAll('.story-text')

    // Image reveal and text animation
    mm.add('(prefers-reduced-motion: no-preference)', () => {

      gsap.from(imageWrapper, {
        scrollTrigger: {
          trigger: imageWrapper,
          start: 'top 85%',
          once: true,
        },

        opacity: 0,
        y: 50,
        scale: 0.96,
        duration: 1.2,
        ease: 'power3.out',
      })

      gsap.from(texts, {
        scrollTrigger: {
          trigger: content,
          start: 'top 85%',
          once: true,
        },

        y: 35,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
      })

    })

    // Desktop image parallax
    mm.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {

        gsap.fromTo(
          image,
          {
            yPercent: -5,
            scale: 1.14,
          },
          {
            yPercent: 5,
            scale: 1.14,
            ease: 'none',

            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        )

      }
    )

    return () => mm.revert()

  }, { scope: container })

}