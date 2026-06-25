const brandDNA = {
  company: {
    name: 'Cafe EZ',
    shortName: 'Cafe EZ',
    tagline: 'Good food, good vibes — right here in Ellicott City.',
    description:
      'A cozy neighborhood cafe serving fresh, house-made breakfast and lunch with specialty coffee. Family-friendly, locally loved.',
    serviceRegion: 'Ellicott City, MD',
  },

  contact: {
    phone: '(410) 000-0000',
    phoneTelLink: 'tel:+14100000000',
    email: 'hello@cafeez.com',
    googleMapsUrl: 'https://maps.google.com/?q=Cafe+EZ+Ellicott+City+MD',
  },

  address: {
    street: '0000 Main St',
    city: 'Ellicott City',
    state: 'MD',
    zip: '21043',
    full: '0000 Main St, Ellicott City, MD 21043',
  },

  hours: {
    display: [
      { label: 'Mon – Fri', value: '7:00 am – 3:00 pm' },
      { label: 'Sat – Sun', value: '8:00 am – 3:00 pm' },
    ],
  },

  social: {
    facebook: 'https://www.facebook.com/CafeEZEllicottCity/',
    instagram: null,
    yelp: null,
  },

  reviews: {
    rating: 4.8,
    totalReviewCount: 200,
    platformLabel: 'Facebook & Google',
    items: [
      {
        author: 'Sarah M.',
        source: 'Google',
        rating: 5,
        text: 'Absolutely love this place! The breakfast sandwiches are incredible and the coffee is always spot on. Staff is super friendly — feels like a real neighborhood gem.',
      },
      {
        author: 'James T.',
        source: 'Facebook',
        rating: 5,
        text: 'Best lunch spot in Ellicott City, hands down. Fresh ingredients, generous portions, and a cozy atmosphere. I come here at least twice a week.',
      },
      {
        author: 'Linda K.',
        source: 'Google',
        rating: 5,
        text: 'Such a charming little cafe. Everything on the menu is delicious and made with care. The avocado toast is my go-to. Highly recommend!',
      },
      {
        author: 'David R.',
        source: 'Yelp',
        rating: 5,
        text: 'Great vibe, great food. I love that they use fresh, local ingredients. The lattes are amazing and the staff always remember my order!',
      },
    ],
  },

  menu: {
    label: 'Our Menu',
    heading: 'Made Fresh, Every Day',
    body: 'From hearty breakfast plates to light lunch bites, everything is crafted with quality ingredients and a whole lot of love.',
    categories: [
      {
        name: 'Breakfast',
        icon: '🍳',
        items: [
          { name: 'EZ Breakfast Sandwich', desc: 'Egg, choice of meat, and cheese on a toasted brioche bun', price: '$8' },
          { name: 'Avocado Toast', desc: 'Smashed avocado, cherry tomatoes, red pepper flakes on sourdough', price: '$10' },
          { name: 'Pancake Stack', desc: 'Fluffy buttermilk pancakes with real maple syrup and butter', price: '$9' },
          { name: 'Yogurt Parfait', desc: 'Greek yogurt, house-made granola, seasonal fresh fruit', price: '$7' },
        ],
      },
      {
        name: 'Lunch',
        icon: '🥪',
        items: [
          { name: 'Turkey Club Wrap', desc: 'Roasted turkey, bacon, avocado, tomato, lettuce and aioli', price: '$12' },
          { name: 'Caprese Panini', desc: 'Fresh mozzarella, heirloom tomato, basil pesto on ciabatta', price: '$11' },
          { name: 'EZ Grain Bowl', desc: 'Quinoa, roasted veggies, chickpeas, lemon tahini dressing', price: '$13' },
          { name: 'Soup of the Day', desc: 'Ask your server — made fresh every morning', price: '$6' },
        ],
      },
      {
        name: 'Drinks',
        icon: '☕',
        items: [
          { name: 'Specialty Latte', desc: 'Espresso, steamed milk, your choice of house syrups', price: '$5' },
          { name: 'Cold Brew', desc: 'Slow-steeped 18 hours, served over ice', price: '$5' },
          { name: 'Matcha Latte', desc: 'Ceremonial-grade matcha with oat milk', price: '$5.50' },
          { name: 'Fresh Juice', desc: 'Pressed daily — ask for today\'s blend', price: '$6' },
        ],
      },
    ],
  },

  trustChips: [
    'Fresh & Local Ingredients',
    'Family-Friendly',
    'Dine-In & Takeout',
    'Catering Available',
  ],

  whyUs: [
    { icon: '🌱', title: 'Locally Sourced', body: 'We partner with local farms and vendors to bring the freshest ingredients straight to your plate.' },
    { icon: '👨‍🍳', title: 'Made From Scratch', body: 'No shortcuts here. Every sauce, every dough, every spread is made in-house from real recipes.' },
    { icon: '🏡', title: 'Neighborhood Vibe', body: 'A welcoming space where regulars feel like family and first-timers feel right at home.' },
    { icon: '⚡', title: 'Quick & Friendly', body: 'Great food doesn\'t have to mean long waits. We move fast without cutting corners.' },
  ],

  copy: {
    hero: {
      eyebrow: 'Ellicott City\'s Favorite Cafe',
      headline: 'Where Every Meal\nFeels Like Home',
      subheadline: 'Fresh breakfast, hearty lunches, and specialty coffee — made with care and served with a smile.',
      cta1: 'View Our Menu',
      cta2: 'Get Directions',
    },
    footerCta: 'Ready to eat? Come visit us in Ellicott City.',
    copyright: `© ${new Date().getFullYear()} Cafe EZ. All rights reserved.`,
  },
};

export default brandDNA;
