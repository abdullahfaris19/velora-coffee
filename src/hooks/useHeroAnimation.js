import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

export default function useHeroAnimation(container) {

  useGSAP(() => {

    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {

      // Hero entrance animation
      const tl = gsap.timeline({
        defaults: {
          ease: 'power3.out',
          duration: 1,
        },
      })

      // Text animation
      tl.from('.hero-text', {
        y: 40,
        opacity: 0,
        stagger: 0.15,
      })

      // Background circle
      .from('.hero-circle', {
        scale: 0.7,
        opacity: 0,
        duration: 1.2,
      }, '-=0.9')

      // Coffee cup entrance
      .from('.hero-cup', {
        scale: 0.8,
        rotation: -8,
        opacity: 0,
        duration: 1.3,
      }, '-=1')

      // Coffee beans entrance
      .from('.hero-bean', {
        scale: 0,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'back.out(1.5)',
      }, '-=0.8')

      // Continuous coffee cup floating
      gsap.to('.hero-cup', {
        y: -12,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })

      // Independent coffee bean floating
      const beans = container.current.querySelectorAll(
        '.hero-bean'
      )

      beans.forEach((bean, index) => {

        gsap.to(bean, {
          y: index % 2 === 0 ? -14 : 14,
          rotation: index % 2 === 0 ? 15 : -15,
          duration: 2.5 + index * 0.4,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        })

      })

    }, container.current)

    // Desktop mouse parallax
    mm.add(
      '(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
      () => {

        const section = container.current
        const visual = section.querySelector('.hero-visual')

        const moveX = gsap.quickTo(visual, 'x', {
          duration: 0.8,
          ease: 'power3.out',
        })

        const moveY = gsap.quickTo(visual, 'y', {
          duration: 0.8,
          ease: 'power3.out',
        })

        function handleMouseMove(event) {

          const rect = section.getBoundingClientRect()

          const x =
            (event.clientX - rect.left) / rect.width - 0.5

          const y =
            (event.clientY - rect.top) / rect.height - 0.5

          moveX(x * 30)
          moveY(y * 30)

        }

        function handleMouseLeave() {
          moveX(0)
          moveY(0)
        }

        section.addEventListener('mousemove', handleMouseMove)
        section.addEventListener('mouseleave', handleMouseLeave)

        return () => {
          section.removeEventListener(
            'mousemove',
            handleMouseMove
          )

          section.removeEventListener(
            'mouseleave',
            handleMouseLeave
          )
        }

      },
      container.current
    )

    return () => mm.revert()

  }, { scope: container })

}