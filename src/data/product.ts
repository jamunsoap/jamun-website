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
      name: 'Pack of 1',
      quantity: 1,
      price: 199,
      originalPrice: 249,
      discountPercentage: 20,
      isPopular: false
    },
    {
      id: 'pack-2',
      name: 'Pack of 2',
      quantity: 2,
      price: 349,
      originalPrice: 498,
      discountPercentage: 30,
      isPopular: true
    },
    {
      id: 'pack-3',
      name: 'Pack of 3',
      quantity: 3,
      price: 449,
      originalPrice: 747,
      discountPercentage: 40,
      isPopular: true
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
      author: 'Pooja Sharma (Delhi)',
      rating: 5,
      date: '2026-08-01',
      title: 'Very effective',
      comment: 'Honestly was skeptical about the jamun ingredient but it worked wonders on my oily T-zone. Very mild scent and doesn\'t leave skin dry like normal soaps.',
      verifiedBuyer: true
    },
    {
      id: 'rev-2',
      author: 'Karan Verma (Mumbai)',
      rating: 5,
      date: '2026-08-05',
      title: 'Amazing scent',
      comment: 'Bought this for tan removal after a Goa trip. Extremely refreshing fragrance of real sandalwood. Lather is very thick, premium quality.',
      verifiedBuyer: true
    },
    {
      id: 'rev-3',
      author: 'Dr. Shruti Sen (Kolkata)',
      rating: 5,
      date: '2026-08-12',
      title: 'Dermatologist approved',
      comment: 'Being a dermatologist I look closely at ingredients. The goat milk base is extremely gentle. My dry skin doesn\'t feel tight post-shower. Highly recommended.',
      verifiedBuyer: true
    },
    {
      id: 'rev-4',
      author: 'Aditya Goel (Bangalore)',
      rating: 5,
      date: '2026-08-14',
      title: 'Premium packaging',
      comment: 'Delivery was quick, packing is beautiful (no plastic!). The soap itself has a nice herbal feel. Pack of 3 is value for money.',
      verifiedBuyer: true
    },
    {
      id: 'rev-5',
      author: 'Meera Iyer (Chennai)',
      rating: 4,
      date: '2026-08-16',
      title: 'Good for acne',
      comment: 'Perfect for humid Chennai weather! Clears up back acne slowly but surely. Smells very natural, not like synthetic perfume.',
      verifiedBuyer: true
    },
    {
      id: 'rev-6',
      author: 'Rohan Joshi (Pune)',
      rating: 5,
      date: '2026-08-18',
      title: 'Lasts long',
      comment: 'Soap does not melt easily if you keep it on a dry dish. Lasts about a month easily. Lathers beautifully with a loofah.',
      verifiedBuyer: true
    },
    {
      id: 'rev-7',
      author: 'Ananya Patel (Ahmedabad)',
      rating: 5,
      date: '2026-08-20',
      title: 'Improved skin texture',
      comment: 'My grandmother suggested using sandalwood for breakouts, and this soap has sandalwood + jamun. Best decision. Skin texture has improved so much.',
      verifiedBuyer: true
    },
    {
      id: 'rev-8',
      author: 'Ishita Sen (Gurgaon)',
      rating: 5,
      date: '2026-08-21',
      title: 'Value for money',
      comment: 'A bit expensive for a single bar but worth every rupee. The fragrance lingers in the bathroom for hours. Very soothing.',
      verifiedBuyer: true
    },
    {
      id: 'rev-9',
      author: 'Yash Wardhan (Jaipur)',
      rating: 5,
      date: '2026-08-22',
      title: 'Highly recommended',
      comment: 'Clean ingredients, beautiful lather. Reduces skin itching during dry winters. Will definitely purchase again.',
      verifiedBuyer: true
    },
    {
      id: 'rev-10',
      author: 'Preeti Nair (Kochi)',
      rating: 5,
      date: '2026-08-23',
      title: 'Eco friendly',
      comment: 'Loved the eco-friendly paper packaging. Soap is very mild on skin. Good for daily body wash.',
      verifiedBuyer: true
    },
    {
      id: 'rev-11',
      author: 'Sanjay K. (Hyderabad)',
      rating: 4,
      date: '2026-08-24',
      title: 'Nice texture',
      comment: 'Very subtle botanical scent. Good scrub texture from the rice particles, gently exfoliates. Value for money pack of 3.',
      verifiedBuyer: true
    },
    {
      id: 'rev-12',
      author: 'Divya M. (Noida)',
      rating: 5,
      date: '2026-08-25',
      title: 'Acne marks fading',
      comment: 'Using it for a month now. My acne marks are slowly fading. Skin feels soft and clear. Pure bliss.',
      verifiedBuyer: true
    },
  ],
  features: [
    'Suitable for all skin types',
    'Dermatologically tested',
    'Deep cleansing',
    'Refreshing fragrance',
    'Chemical-free formulation'
  ]
};
