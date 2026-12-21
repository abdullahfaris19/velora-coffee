import cappuccino from '../assets/optimized/coffee-cup.webp'
import caramelLatte from '../assets/optimized/caramel-latte.webp'
import icedMocha from '../assets/optimized/iced-mocha.webp'

const products = [
  {
    id: 1,
    name: 'Classic Cappuccino',
    description:
      'Rich espresso topped with silky steamed milk and a delicate layer of foam.',
    price: 850,
    image: cappuccino,
  },

  {
    id: 2,
    name: 'Caramel Latte',
    description:
      'Smooth espresso blended with creamy milk and golden caramel drizzle.',
    price: 950,
    image: caramelLatte,
  },

  {
    id: 3,
    name: 'Iced Mocha',
    description:
      'Chilled espresso with rich chocolate, fresh milk and refreshing ice.',
    price: 1050,
    image: icedMocha,
  },
]

export default products