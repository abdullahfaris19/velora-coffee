# Velora Coffee

[**Explore the live demo**](https://velora-coffee-nine.vercel.app/) · [Meet the developer](https://github.com/abdullahfaris19)

![React](https://img.shields.io/badge/React-20232a?logo=react)
![Vite](https://img.shields.io/badge/Vite-5539a6?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-075985?logo=tailwindcss)
![GSAP](https://img.shields.io/badge/GSAP-18210e?logo=greensock)

Velora is a fictional coffee shop in Sri Lanka. I designed the storefront in Figma and built it in React so visitors can browse signature drinks, adjust their cart and try a pickup or delivery order.

[![Velora Coffee desktop and mobile design preview](docs/velora-preview.png)](https://velora-coffee-nine.vercel.app/)

*Desktop and mobile design preview from Figma.*

## Try the ordering flow

1. Select **Explore Menu** and add one Classic Cappuccino and one Caramel Latte.
2. Open the cart. The subtotal should be Rs. 1,800.
3. Switch from pickup to delivery. The Rs. 350 fee brings the total to Rs. 2,150.
4. Use sample details to complete the demo and review the confirmation.

Checkout is simulated. No real orders or payments are processed.

## Features

- Responsive navigation and a slide-out cart with quantity controls
- GSAP hero animations and scroll effects with ScrollTrigger
- Product cards with WebP photography and prices in Sri Lankan rupees
- Pickup and delivery options with a live order summary

## Run locally

Install Git, Node.js 22.12 or a newer compatible release, and npm.

```sh
git clone https://github.com/abdullahfaris19/velora-coffee.git
cd velora-coffee
npm ci
npm run dev
```

Open the local URL printed by Vite. To test the production build, stop the development server and run

```sh
npm run build
npm run preview
```

## Image optimization

To regenerate the optimized images from the original assets, run

```sh
node scripts/optimize-images.js
```

The five WebP images went from 1,475.15 KiB combined to 296.89 KiB, a reduction of about **80%**. The largest saving came from resizing the decorative coffee bean, which went from 444.88 KiB to 7.06 KiB.

## Lighthouse results

Two local production preview runs gave the following scores out of 100.

| Run | Performance | Accessibility | Best Practices | SEO |
| --- | ---: | ---: | ---: | ---: |
| 1 | 88 | 100 | 100 | 100 |
| 2 | 100 | 100 | 100 | 100 |

Results can vary by device, network and hosting environment.

Designed and developed by [Abdullah Faris](https://github.com/abdullahfaris19). Hosted on Vercel.
