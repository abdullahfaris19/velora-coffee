import products from '../data/products'

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Menu', href: '#menu' },
  { name: 'Our Story', href: '#story' },
  { name: 'Contact', href: '#contact' },
]

function Footer() {

  const currentYear = new Date().getFullYear()

  return (
    <footer
      id="contact"
      className="bg-espresso text-white"
    >

      <div
        className="max-w-[1440px] mx-auto
                   px-6 md:px-12 lg:px-24
                   pt-16 lg:pt-20 pb-8"
      >

        {/* Footer Main Content */}
        <div
          className="grid grid-cols-2
                     lg:grid-cols-5
                     gap-10 lg:gap-12"
        >

          {/* Brand Information */}
          <div className="col-span-2">

            <a
              href="#home"
              className="font-display font-bold
                         text-3xl lg:text-4xl"
            >
              Velora<span className="text-caramel">.</span>
            </a>

            <p
              className="mt-6 max-w-[280px]
                         text-white/80 text-sm
                         md:text-base leading-relaxed"
            >
              Bringing people together through
              freshly brewed coffee and
              unforgettable moments.
            </p>

            {/* Social Platforms */}
            <div
              className="flex flex-wrap gap-5
                         mt-6 text-sm font-medium
                         text-white/90"
            >
              <span>Instagram</span>
              <span>Facebook</span>
              <span>TikTok</span>
            </div>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="font-sans font-semibold text-lg mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">

              {quickLinks.map((link) => (

                <li key={link.name}>

                  <a
                    href={link.href}
                    className="text-white/70 text-sm
                               hover:text-caramel
                               transition-colors duration-300"
                  >
                    {link.name}
                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* Menu Links */}
          <div>

            <h3 className="font-sans font-semibold text-lg mb-6">
              Our Menu
            </h3>

            <ul className="space-y-4">

              {products.map((product) => (

                <li key={product.id}>

                  <a
                    href="#menu"
                    className="text-white/70 text-sm
                               hover:text-caramel
                               transition-colors duration-300"
                  >
                    {product.name}
                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* Contact Information */}
          <div className="col-span-2 lg:col-span-1">

            <h3 className="font-sans font-semibold text-lg mb-6">
              Contact Us
            </h3>

            <address
              className="not-italic text-white/70
                         text-sm space-y-4"
            >

              <p>Colombo, Sri Lanka</p>

              <p className="break-words">
                hello@velora.example
              </p>

              <p>Mon – Sun</p>

              <p>8 AM – 10 PM</p>

            </address>

          </div>

        </div>

        {/* Footer Divider */}
        <div className="border-t border-white/25 mt-14" />

        {/* Footer Bottom */}
        <div
          className="flex flex-col md:flex-row
                     items-center justify-between
                     gap-5 pt-7 text-center"
        >

          <p className="text-white/60 text-xs md:text-sm">

            © {currentYear} Velora Coffee.
            All rights reserved.

          </p>

          <div
            className="flex gap-6 text-xs
                       md:text-sm text-white/60"
          >
            <span>Privacy Policy</span>
            <span>Terms & Conditions</span>
          </div>

        </div>

      </div>

    </footer>
  )
}

export default Footer