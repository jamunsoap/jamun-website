import { Product } from '../types/product';

export const jaduiJamunSoap: Product = {
  id: 'prod-jamun-01',
  slug: 'jadui-jamun-soap',
  title: 'Jadui Jamun Soap',
  subtitle: 'NATURAL BOTANICAL SOAP',
  tagline: 'Experience Natural Freshness Everyday',
  description: 'A refreshing handcrafted soap enriched with Jamun, Sandalwood, Goat Milk and Rice for naturally fresh and healthy-looking skin.',
  rating: 4.9,
  reviewCount: 1224,
  badgeText: 'Save 25%',
  inStock: true,
  images: [
    '/images/front-box-all.png',
    '/images/box-with-soap.png',
    '/images/only-soap.png',
    '/images/open-box-soap.png',
    '/images/why-jadui-jamun.png'
  ],
  packOptions: [
    {
      id: 'pack-1',
      name: '1 Soap',
      quantity: 1,
      price: 299,
      originalPrice: 399,
      discountPercentage: 25,
      isPopular: true
    },
    {
      id: 'pack-3',
      name: 'Pack of 3',
      quantity: 3,
      price: 849,
      originalPrice: 1197,
      discountPercentage: 29
    },
    {
      id: 'pack-5',
      name: 'Pack of 5',
      quantity: 5,
      price: 1399,
      originalPrice: 1995,
      discountPercentage: 30
    }
  ],
  ingredients: [
    {
      id: 'ing-1',
      name: 'Jamun',
      description: 'Rich in Ellagic acid & Vitamin C for oil balance and antioxidant healing.'
    },
    {
      id: 'ing-2',
      name: 'Sandalwood',
      description: 'Traditionally valued for its cooling, soothing, and anti-inflammatory fragrance.'
    },
    {
      id: 'ing-3',
      name: 'Goat Milk',
      description: 'Nourishes the skin barrier, keeping it moisturized and highly soft.'
    },
    {
      id: 'ing-4',
      name: 'Rice',
      description: 'Natural, ultra-fine polishing scrub for smooth-looking skin.'
    }
  ],
  usageInstructions: [
    'Wet the Jadui Jamun Soap bar and your skin with water.',
    'Lather up the soap in your hands and massage gently on your face or body in circular motions.',
    'Rinse thoroughly with clean water and pat dry for a fresh feeling.',
    'Rinse and Enjoy Freshness'
  ],
  reviews: [
    {
      id: 'rev-1',
      author: 'Riya S.',
      rating: 5,
      date: '2026-08-01',
      title: 'Amazing',
      comment: 'The fragrance is amazing and the soap feels very refreshing.',
      verifiedBuyer: true
    },
    {
      id: 'rev-2',
      author: 'Neha P.',
      rating: 5,
      date: '2026-08-05',
      title: 'Skin feels so soft',
      comment: 'I have been using this soap for a week now, and my skin has never felt softer. The goat milk really works wonders!',
      verifiedBuyer: true
    },
    {
      id: 'rev-3',
      author: 'Arjun K.',
      rating: 5,
      date: '2026-08-12',
      title: 'Refreshing scent',
      comment: 'Absolutely love the sandalwood and jamun mix. It is so refreshing to use after a long day at work.',
      verifiedBuyer: true
    }
  ],
  features: [
    'Suitable for all skin types',
    'Dermatologically tested',
    'Deep cleansing',
    'Refreshing fragrance',
    'Chemical-free formulation'
  ]
};
