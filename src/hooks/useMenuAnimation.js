import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

export default function useMenuAnimation(container) {

  useGSAP(() => {

    const mm = gsap.matchMedia()

    const section = container.current

    const headings = section.querySelectorAll('.menu-text')
    const cards = section.querySelectorAll('.menu-card')
    const grid = section.querySelector('.menu-grid')

    // Heading animations
    mm.add('(prefers-reduced-motion: no-preference)', () => {

      gsap.from(headings, {
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          once: true,
        },

        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: 'power3.out',
      })

    })

    // Desktop product card animations
    mm.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {

        gsap.from(cards, {
          scrollTrigger: {
            trigger: grid,
            start: 'top 85%',
            once: true,
          },

          y: 70,
          opacity: 0,
          scale: 0.96,
          duration: 1,
          stagger: 0.18,
          ease: 'power3.out',
        })

      }
    )

    // Mobile and tablet animations
    mm.add(
      '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
      () => {

        cards.forEach((card) => {

          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },

            y: 45,
            opacity: 0,
            duration: 0.85,
            ease: 'power3.out',
          })

        })

      }
    )

    // Clean up animations
    return () => mm.revert()

  }, { scope: container })

}