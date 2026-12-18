import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Menu', href: '#menu' },
  { name: 'Our Story', href: '#story' },
  { name: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="relative z-50 bg-cream">

      <nav
        aria-label="Main navigation"
        className="max-w-[1440px] mx-auto px-6
                   md:px-12 lg:px-24 h-20 lg:h-24
                   flex items-center justify-between"
      >

        {/* Logo */}
        <a
          href="#home"
          onClick={() => setIsOpen(false)}
          className="font-display font-bold
                     text-3xl lg:text-4xl text-espresso"
        >
          Velora<span className="text-caramel">.</span>
        </a>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center
                       gap-8 lg:gap-16">

          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="text-espresso font-medium
                           hover:text-caramel
                           transition-colors duration-300"
              >
                {link.name}
              </a>
            </li>
          ))}

        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-4">

          <a
            href="#menu"
            onClick={() => setIsOpen(false)}
            className="bg-coffee text-white
                       px-5 py-2.5 lg:px-8 lg:py-3
                       rounded-full text-sm lg:text-base
                       font-medium hover:bg-espresso
                       hover:scale-105
                       transition-all duration-300"
          >
            Order Now
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-espresso
                       flex items-center justify-center
                       size-11"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

      </nav>

      {/* Mobile Navigation */}
      <nav
        id="mobile-menu"
        aria-label="Mobile navigation"
        hidden={!isOpen}
        className="md:hidden absolute top-full
                   left-0 w-full bg-cream
                   shadow-lg px-6 pb-6"
      >
        <ul className="flex flex-col gap-2">

          {navLinks.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block py-3 font-medium
                           text-espresso hover:text-caramel
                           transition-colors duration-300"
              >
                {link.name}
              </a>
            </li>
          ))}

        </ul>
      </nav>

    </header>
  )
}

export default Navbar