export interface Product {
  id: number
  name: string
  image: string
  backImage?: string
  modelImage?: string
  description: string
  shortDescription: string
  price: number
  category: string
  fabric: string
  gsm: number
  sizes: string[]
  colors: string[]
  featured: boolean
}

const products: Array<Product> = [
  {
    id: 1,
    name: 'Classic STRV T-Shirt (Black)',
    image: '/images/products/strv-tshirt-black-front.jpg',
    backImage: '/images/products/strv-tshirt-black-back.jpg',
    modelImage: '/images/products/strv-tshirt-black-model.jpg',
    description:
      'The cornerstone of the STRV collection. This classic black tee features our signature minimalist logo in crisp white. Cut for a relaxed street-ready fit with premium combed cotton for all-day comfort. Whether you\'re layering under a jacket or rocking it solo, this tee represents the STRV ethos: clean, bold, authentic.',
    shortDescription: 'The cornerstone of the STRV collection. Premium combed cotton, signature logo.',
    price: 899,
    category: 'T-Shirts',
    fabric: '100% Combed Cotton',
    gsm: 180,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'White', 'Dark Gray'],
    featured: true,
  },
  {
    id: 2,
    name: 'STRV Oversized Hoodie',
    image: '/images/products/strv-hoodie-front.jpg',
    backImage: '/images/products/strv-hoodie-back.jpg',
    modelImage: '/images/products/strv-hoodie-model.jpg',
    description:
      'Heavyweight fleece oversized hoodie built for the streets. Features a kangaroo pocket, ribbed cuffs and hem, and the STRV wordmark embroidered on the chest. Drop-shoulder silhouette for that signature oversized look that\'s defined Filipino streetwear.',
    shortDescription: 'Heavyweight fleece oversized hoodie. Drop-shoulder silhouette, STRV wordmark embroidery.',
    price: 1499,
    category: 'Hoodies',
    fabric: '80% Cotton / 20% Polyester Fleece',
    gsm: 320,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Off-White', 'Charcoal'],
    featured: true,
  },
  {
    id: 3,
    name: 'STRV Cargo Pants',
    image: '/images/products/strv-cargo-front.jpg',
    backImage: '/images/products/strv-cargo-back.jpg',
    modelImage: '/images/products/strv-cargo-model.jpg',
    description:
      'Multi-pocket cargo pants with a relaxed tapered fit. Six spacious pockets including two large cargo side pockets. Elastic waistband with drawstring for comfort. STRV patch logo on the left cargo pocket. Crafted from durable ripstop twill for the Manila heat.',
    shortDescription: 'Relaxed tapered cargo pants. Multi-pocket, durable ripstop twill.',
    price: 1299,
    category: 'Bottoms',
    fabric: '100% Ripstop Cotton Twill',
    gsm: 220,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black', 'Olive', 'Beige'],
    featured: false,
  },
  {
    id: 4,
    name: 'STRV Dad Cap',
    image: '/images/products/strv-cap-front.jpg',
    backImage: '/images/products/strv-cap-back.jpg',
    modelImage: '/images/products/strv-cap-model.jpg',
    description:
      'Classic unstructured dad cap with STRV embroidered logo on the front panel. Adjustable brass buckle closure. One size fits most. Low-profile crown, curved brim. The finishing touch to any STRV fit.',
    shortDescription: 'Unstructured dad cap with embroidered STRV logo. Adjustable brass buckle.',
    price: 599,
    category: 'Accessories',
    fabric: '100% Washed Cotton Twill',
    gsm: 0,
    sizes: ['One Size'],
    colors: ['Black', 'White', 'Navy'],
    featured: false,
  },
  {
    id: 5,
    name: 'STRV Track Jacket',
    image: '/images/products/strv-track-jacket-front.jpg',
    backImage: '/images/products/strv-track-jacket-back.jpg',
    modelImage: '/images/products/strv-track-jacket-model.jpg',
    description:
      'Retro-inspired track jacket with a modern street sensibility. Zip-up front, ribbed collar, cuffs and hem. Chest and sleeve STRV branding. Side zip pockets. Lightweight but warm enough for Manila evenings. A statement piece that bridges sport and style.',
    shortDescription: 'Retro-inspired track jacket. Lightweight, STRV chest and sleeve branding.',
    price: 1799,
    category: 'Jackets',
    fabric: '100% Polyester Tricot',
    gsm: 150,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: ['Black/White', 'Black/Red', 'All Black'],
    featured: true,
  },
  {
    id: 6,
    name: 'STRV Boxy Tee (White)',
    image: '/images/products/strv-boxy-tee-white-front.jpg',
    backImage: '/images/products/strv-boxy-tee-white-back.jpg',
    modelImage: '/images/products/strv-boxy-tee-white-model.jpg',
    description:
      'The boxy cut white tee — a wardrobe essential. Oversized boxy silhouette drops lower on the body for a modern streetwear look. Features a large STRV graphic print on the back and a small chest logo. Heavyweight cotton for structure that holds its shape wash after wash.',
    shortDescription: 'Boxy oversized white tee. Large STRV back graphic, heavyweight cotton.',
    price: 799,
    category: 'T-Shirts',
    fabric: '100% Heavyweight Cotton',
    gsm: 220,
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    colors: ['White', 'Cream', 'Light Gray'],
    featured: false,
  },
]

export default products
