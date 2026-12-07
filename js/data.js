export const BUSINESS_INFO = {
  name: 'The Baker & Co',
  sinceYear: 2019,
  tagline: 'Authentic French Patisserie',
  streetAddress: 'OP Raman Rd, Opposite Dr. Balraj Clinic',
  landmark: 'Opposite Dr. Balraj Clinic',
  locality: 'Eranhipalam',
  cityState: 'Kozhikode, Kerala',
  postalCode: '673020',
  nearbyRoad: 'Near Wayanad Rd',
  phoneDisplay: '+91 89529 00800',
  phoneHref: 'tel:+918952900800',
  whatsappDigits: '918952900800',
  instagramHandle: '@thebakerandco.in',
  instagramUrl: 'https://www.instagram.com/thebakerandco.in/',
  instagramFollowers: '24K+',
  googleMapsUrl: 'https://share.google/Mbs4XjQOG7NY91Ftt',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=The%20Baker%20%26%20Co%2C%20OP%20Raman%20Rd%2C%20Eranhipalam%2C%20Kozhikode%2C%20Kerala&t=&z=16&ie=UTF8&iwloc=&output=embed',
  rating: 4.7,
  reviewCount: 1437,
  priceRangeDisplay: '₹200 – ₹1,200',
  openHour: 10,
  openMinute: 0,
  closeHour: 22,
  closeMinute: 45,
  hoursDisplay: '10:00 AM – 10:45 PM',
  peakHoursDisplay: '6:00 PM – 11:00 PM',
};

export const DELIVERY_FEE_INR = 60;
export const FREE_DELIVERY_THRESHOLD_INR = 800;

export const PATISSERIE_IMAGES = {
  interior: './assets/images/interior-counter.jpg',
  brownie: './assets/images/brownie-chocolat.jpg',
  tiramisu: './assets/images/tiramisu-slice.jpg',
  basque: './assets/images/basque-cheesecake.jpg',
  tart: './assets/images/chocolate-tart.jpg',
  cake: './assets/images/celebration-cake.jpg',
};

export const PASTRY_CATEGORIES = [
  { id: 'all', label: 'All Creations' },
  { id: 'signature-slices', label: 'Signature Slices' },
  { id: 'cheesecakes-tarts', label: 'Cheesecakes & Tarts' },
  { id: 'whole-cakes', label: 'Celebration Cakes' },
];

export const SIGNATURE_PASTRIES = [
  {
    id: 'brownie-au-chocolat',
    name: 'Brownie Au Chocolat',
    frenchSubtitle: 'House Signature · Dark Ganache',
    category: 'signature-slices',
    categoryLabel: 'Signature Slices',
    priceInr: 240,
    servingNote: 'Single Slice',
    description:
      'Our most-talked-about creation in Kozhikode: an ultra-dense Belgian dark chocolate brownie crowned with a silky dark ganache glaze and roasted cacao nibs.',
    tastingNote: '70% Couverture · Fudgy & Deep',
    imageKey: 'brownie',
    featured: true,
  },
  {
    id: 'classic-tiramisu-slice',
    name: 'Classic Tiramisu Slice',
    frenchSubtitle: 'Espresso & Whipped Mascarpone',
    category: 'signature-slices',
    categoryLabel: 'Signature Slices',
    priceInr: 290,
    servingNote: 'Single Slice',
    description:
      'Delicate savoiardi biscuits steeped in freshly pulled espresso, layered with airy whipped mascarpone cream and finished with sifted Dutch-process cocoa.',
    tastingNote: 'Velvety · Aromatic Espresso',
    imageKey: 'tiramisu',
    featured: true,
  },
  {
    id: 'burnt-basque-cheesecake',
    name: 'Burnt Basque Cheesecake',
    frenchSubtitle: 'Caramelized Crust · Custard Heart',
    category: 'cheesecakes-tarts',
    categoryLabel: 'Cheesecakes & Tarts',
    priceInr: 310,
    servingNote: 'Single Wedge',
    description:
      'Baked hot for a deeply caramelized mahogany top while keeping a lush, custard-soft Madagascar vanilla cream center that melts on the spoon.',
    tastingNote: 'Toasted Caramel · Silky Vanilla',
    imageKey: 'basque',
    featured: true,
  },
  {
    id: 'noisette-au-chocolat-tart',
    name: 'Noisette Au Chocolat Tart',
    frenchSubtitle: 'Pâte Sucrée · Roasted Hazelnut',
    category: 'cheesecakes-tarts',
    categoryLabel: 'Cheesecakes & Tarts',
    priceInr: 280,
    servingNote: 'Individual Tart',
    description:
      'Crisp golden French sweet-pastry shell filled with rich dark chocolate ganache, praline crunch, and whole caramelized Piedmont hazelnuts.',
    tastingNote: 'Crisp Shell · Praline Crunch',
    imageKey: 'tart',
    featured: true,
  },
  {
    id: 'trio-chocolate-celebration',
    name: 'Trio Chocolate Entremets',
    frenchSubtitle: 'Dark, Milk & Ivory Mousse',
    category: 'whole-cakes',
    categoryLabel: 'Celebration Cakes',
    priceInr: 1150,
    servingNote: '1 kg Whole Cake',
    description:
      'Three distinct Belgian chocolate mousse tiers set over moist chocolate génoise, dressed in matte cocoa velvet and hand-tempered dark curls.',
    tastingNote: 'Serves 8–10 · Celebrations',
    imageKey: 'cake',
    featured: true,
  },
  {
    id: 'evening-patisserie-box',
    name: 'La Boîte Dégustation',
    frenchSubtitle: 'Curated Box of Four',
    category: 'whole-cakes',
    categoryLabel: 'Celebration Cakes',
    priceInr: 980,
    servingNote: '4 Signature Slices',
    description:
      'A ribbon-tied boutique tasting box featuring Brownie Au Chocolat, Classic Tiramisu, Burnt Basque Cheesecake, and Noisette Au Chocolat Tart.',
    tastingNote: 'Ideal for Gifting & Evenings',
    imageKey: 'interior',
    featured: true,
  },
];

export const COUNTER_LEDGER_ITEMS = [
  {
    id: 'lotus-biscoff-cheesecake',
    name: 'Lotus Biscoff Cheesecake Slice',
    note: 'Spiced caramelized speculoos crust & silky cream cheese',
    priceInr: 320,
    category: 'cheesecakes-tarts',
  },
  {
    id: 'blueberry-compote-cheesecake',
    name: 'Blueberry Compote Cheesecake',
    note: 'Slow-simmered wild berry reduction on baked vanilla cheesecake',
    priceInr: 295,
    category: 'cheesecakes-tarts',
  },
  {
    id: 'dark-chocoladen-slice',
    name: 'Dark Chocoladen Torte Slice',
    note: 'Multi-layer bittersweet chocolate sponge with espresso glaze',
    priceInr: 260,
    category: 'signature-slices',
  },
  {
    id: 'custom-celebration-half-kg',
    name: 'Custom Celebration Cake (500g)',
    note: 'Choice of Belgian Truffle, Red Velvet, or Hazelnut Praline',
    priceInr: 680,
    category: 'whole-cakes',
  },
];

export const GALLERY_SLIDES = [
  {
    id: 'slide-interior',
    title: 'Warm Sand, Soft Spotlights & The Long Glass Counter',
    subtitle:
      'Our serene boutique patisserie on OP Raman Rd — sculpted around a signature round pillar, light oak tables, and a cosy corner made for unhurried Kozhikode evenings.',
    locationTag: 'Eranhipalam Interior · OP Raman Rd',
    imageKey: 'interior',
    reelDuration: '0:14',
    reelCaption: 'Evening glow at the pastry counter · 6 PM – 10:45 PM',
  },
  {
    id: 'slide-brownie',
    title: 'Brownie Au Chocolat — Freshly Glazed Every Morning',
    subtitle:
      'Tempered Belgian dark chocolate poured over dense fudgy squares and finished with crunchy cacao nibs.',
    locationTag: 'House Favorite · ₹240',
    imageKey: 'brownie',
    reelDuration: '0:11',
    reelCaption: 'Warm ganache pour & clean patisserie cut',
  },
  {
    id: 'slide-tiramisu',
    title: 'Layered Tiramisu & Freshly Pulled Espresso',
    subtitle:
      'Feather-light mascarpone folded in small batches and dusted with dark Dutch cocoa to order.',
    locationTag: 'Evening Pairing · ₹290',
    imageKey: 'tiramisu',
    reelDuration: '0:12',
    reelCaption: 'Cocoa veil dusting at the dessert bar',
  },
  {
    id: 'slide-tart',
    title: 'Noisette Au Chocolat — Crisp Pâte Sucrée & Hazelnut',
    subtitle:
      'Golden fluted shells baked to a delicate snap and filled with bittersweet chocolate ganache and caramelized nuts.',
    locationTag: 'French Tarts · ₹280',
    imageKey: 'tart',
    reelDuration: '0:15',
    reelCaption: 'Caramelized Piedmont hazelnuts over mirror ganache',
  },
  {
    id: 'slide-cake',
    title: 'Minimalist Celebration Cakes for Calicut’s Milestones',
    subtitle:
      'Architectural entremets and bespoke birthday or anniversary cakes crafted in our Eranhipalam kitchen since 2019.',
    locationTag: 'Celebration Orders · ₹680 – ₹1,200',
    imageKey: 'cake',
    reelDuration: '0:16',
    reelCaption: 'Three-tier Belgian mousse velvet finish',
  },
];

export const GUEST_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Neha Raveendran',
    context: 'Google Review · Eranhipalam Local Guide',
    rating: 5,
    quote:
      'Hands down the finest brownie in Calicut. The Brownie Au Chocolat has the richest dark ganache without being cloying, and the calm sand-toned interiors make it our favourite late-evening stop.',
    dishMentioned: 'Brownie Au Chocolat',
  },
  {
    id: 'rev-2',
    author: 'Faisal Mohammed',
    context: 'Google Review · Verified Guest',
    rating: 5,
    quote:
      'Ordered a Trio Chocolate cake for our anniversary and ended up sitting for Tiramisu and coffee too. Authentic French finesse right off OP Raman Road — attentive counter service even during the 8 PM rush.',
    dishMentioned: 'Trio Chocolate & Tiramisu',
  },
  {
    id: 'rev-3',
    author: 'Ananya Menon',
    context: 'Google Review · Dessert Enthusiast',
    rating: 5,
    quote:
      'Every slice in the glass counter looks like a Parisian boutique display. The Burnt Basque Cheesecake has that exact caramelized edge and creamy center you rarely find outside big metros.',
    dishMentioned: 'Burnt Basque Cheesecake',
  },
];

export const EVENING_RHYTHM = [
  { slot: '10 AM – 1 PM', level: 32, note: 'Fresh Morning Bake' },
  { slot: '1 PM – 5 PM', level: 48, note: 'Quiet Afternoon Coffee' },
  { slot: '6 PM – 8 PM', level: 82, note: 'Evening Dessert Rush' },
  { slot: '8 PM – 10:45 PM', level: 96, note: 'Peak Night Patisserie' },
];

export function filterPastries(items, category) {
  if (category === 'all') return items;
  return items.filter((item) => item.category === category);
}

export function formatINR(amount) {
  const safeAmount = Math.max(0, Math.round(amount));
  return `₹${safeAmount.toLocaleString('en-IN')}`;
}

export function calculateOrderTotals(entries, fulfillment) {
  const itemCount = entries.reduce(
    (sum, entry) => sum + Math.max(0, entry.quantity),
    0
  );
  const subtotalInr = entries.reduce(
    (sum, entry) =>
      sum + Math.max(0, entry.priceInr) * Math.max(0, entry.quantity),
    0
  );

  if (itemCount === 0) {
    return {
      itemCount: 0,
      subtotalInr: 0,
      deliveryFeeInr: 0,
      totalInr: 0,
      qualifiesForFreeDelivery: false,
      amountToFreeDeliveryInr: FREE_DELIVERY_THRESHOLD_INR,
    };
  }

  const qualifiesForFreeDelivery =
    fulfillment === 'pickup' || subtotalInr >= FREE_DELIVERY_THRESHOLD_INR;
  const deliveryFeeInr =
    fulfillment === 'delivery' && !qualifiesForFreeDelivery
      ? DELIVERY_FEE_INR
      : 0;

  return {
    itemCount,
    subtotalInr,
    deliveryFeeInr,
    totalInr: subtotalInr + deliveryFeeInr,
    qualifiesForFreeDelivery,
    amountToFreeDeliveryInr: Math.max(
      0,
      FREE_DELIVERY_THRESHOLD_INR - subtotalInr
    ),
  };
}

/**
 * Evaluates opening status in India Standard Time (UTC+5:30).
 * Open daily 10:00 AM (600 min) to 10:45 PM (1365 min).
 * Peak dessert atmosphere: 6:00 PM (1080 min) to 10:45 PM (1365 min).
 */
export function getOpenStatus(date) {
  const utcMinutes = date.getUTCHours() * 60 + date.getUTCMinutes();
  const istMinutes = (utcMinutes + 330) % 1440;

  const openMinutes = BUSINESS_INFO.openHour * 60 + BUSINESS_INFO.openMinute;
  const closeMinutes = BUSINESS_INFO.closeHour * 60 + BUSINESS_INFO.closeMinute;
  const peakStartMinutes = 18 * 60;

  const isOpen = istMinutes >= openMinutes && istMinutes < closeMinutes;
  const isEveningPeak =
    istMinutes >= peakStartMinutes && istMinutes < closeMinutes;

  if (!isOpen) {
    return {
      isOpen: false,
      isEveningPeak: false,
      label: 'Currently Closed',
      sublabel: 'Opens daily at 10:00 AM IST',
    };
  }

  if (isEveningPeak) {
    return {
      isOpen: true,
      isEveningPeak: true,
      label: 'Open Now · Peak Evening Hours',
      sublabel: 'Serving fresh pastries until 10:45 PM IST',
    };
  }

  return {
    isOpen: true,
    isEveningPeak: false,
    label: 'Open Now',
    sublabel: 'Open today until 10:45 PM IST',
  };
}

export function validateNewsletterForm(input) {
  const email = (input.email || '').trim();
  if (!email) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validateOrderForm(input) {
  if (input.itemCount <= 0) {
    return { valid: false, error: 'Add at least one pastry to your box first.' };
  }
  if ((input.customerName || '').trim().length < 2) {
    return { valid: false, error: 'Please enter your name.' };
  }
  const digits = (input.phone || '').replace(/\D/g, '');
  if (digits.length < 10) {
    return {
      valid: false,
      error: 'Please enter a valid 10-digit phone number.',
    };
  }
  if (
    input.fulfillment === 'delivery' &&
    (input.address || '').trim().length < 6
  ) {
    return {
      valid: false,
      error: 'Please enter your Kozhikode delivery address or landmark.',
    };
  }
  return { valid: true };
}

export function buildWhatsAppOrderMessage(params) {
  const totals = calculateOrderTotals(params.entries, params.fulfillment);
  const lines = [
    `Hello The Baker & Co, I'd like to place an order:`,
    '',
    ...params.entries.map(
      (item) =>
        `• ${item.quantity}× ${item.name} (${formatINR(
          item.priceInr * item.quantity
        )})`
    ),
    '',
    `Fulfillment: ${
      params.fulfillment === 'delivery'
        ? 'Kozhikode Delivery'
        : 'Counter Pickup (OP Raman Rd)'
    }`,
    `Total: ${formatINR(totals.totalInr)}`,
    `Name: ${params.customerName.trim()}`,
    `Phone: ${params.phone.trim()}`,
  ];

  if (params.fulfillment === 'delivery' && params.address && params.address.trim()) {
    lines.push(`Address: ${params.address.trim()}`);
  }
  if (params.notes && params.notes.trim()) {
    lines.push(`Notes: ${params.notes.trim()}`);
  }

  return lines.join('\n');
}

export function generateOrderReference(phone, totalInr) {
  const phoneTail = (phone || '').replace(/\D/g, '').slice(-2) || '09';
  return `BC-${phoneTail}${String(Math.max(0, Math.round(totalInr)))
    .slice(-2)
    .padStart(2, '0')}`;
}
