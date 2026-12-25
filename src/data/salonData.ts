import heroBride from '../assets/images/hero_south_indian_bride_1798182498566.jpg';
import bridalGold from '../assets/images/bridal_collection_gold_1798182497569.jpg';
import hairBraiding from '../assets/images/traditional_hair_braiding_1798182499372.jpg';
import mehendiHands from '../assets/images/mehendi_bridal_hands_1798182499260.jpg';
import ayurvedicSpa from '../assets/images/facial_ayurvedic_spa_1798182499271.jpg';
import sareeDraping from '../assets/images/gallery_saree_draping_1798182499345.jpg';
import heroSlide1 from '../assets/images/hero_slide_1.jpg';
import heroSlide2 from '../assets/images/hero_slide_2.jpg';
import heroSlide3 from '../assets/images/hero_slide_3.jpg';
import heroSlide4 from '../assets/images/hero_slide_4.jpg';

export const SALON_IMAGES = {
  heroBride,
  bridalGold,
  hairBraiding,
  mehendiHands,
  ayurvedicSpa,
  sareeDraping,
  heroSlide1,
  heroSlide2,
  heroSlide3,
  heroSlide4,
} as const;

export const SALON_INFO = {
  name: 'Thamarai',
  fullName: 'Thamarai Traditional Beauty Parlour',
  phoneDisplay: '+91 98401 23456',
  phoneWhatsApp: '919840123456',
  email: 'appointments@thamaraibeauty.in',
  instagram: '@thamarai.beauty',
  instagramUrl: 'https://instagram.com',
  address: '18 Luz Church Road, Mylapore, Chennai, Tamil Nadu 600004',
  mapsUrl: 'https://maps.google.com/?q=18+Luz+Church+Road+Mylapore+Chennai',
  hoursPrimary: 'Tuesday – Sunday: 9:30 AM – 8:30 PM',
  hoursSecondary: 'Monday: Private Bridal Appointments Only',
};

export type ServiceCategory =
  | 'All'
  | 'Bridal & Saree'
  | 'Hair & Styling'
  | 'Skin & Rituals'
  | 'Hands & Care';

export interface BeautyService {
  id: string;
  number: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  duration: string;
  price: number;
  summary: string;
  highlights: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'Bridal & Saree',
  'Hair & Styling',
  'Skin & Rituals',
  'Hands & Care',
];

export const SERVICES: BeautyService[] = [
  {
    id: 'bridal-makeup',
    number: '01',
    name: 'Bridal Makeup',
    category: 'Bridal & Saree',
    duration: '180 min',
    price: 18500,
    summary: 'Custom South Indian Muhurtham finish with long-wear skin prep, kohl-defined eyes, and silk-matched lip tones.',
    highlights: 'Includes trial consultation & lash setting',
  },
  {
    id: 'saree-draping',
    number: '02',
    name: 'Saree Draping',
    category: 'Bridal & Saree',
    duration: '45 min',
    price: 1800,
    summary: 'Crisp Kanchipuram box-pleating, Madisar, and reception drapes pinned neatly for effortless all-day movement.',
    highlights: 'Pre-pleating and steam pressing available',
  },
  {
    id: 'traditional-makeup',
    number: '03',
    name: 'Traditional Makeup',
    category: 'Bridal & Saree',
    duration: '90 min',
    price: 6500,
    summary: 'Luminous festive and muhurtham guest looks inspired by classic Tamil and Kerala heritage aesthetics.',
    highlights: 'Tailored for temple visits & family functions',
  },
  {
    id: 'hair-styling',
    number: '04',
    name: 'Hair Styling',
    category: 'Hair & Styling',
    duration: '60 min',
    price: 2200,
    summary: 'Sculpted low buns, temple-inspired updos, and soft silk waves anchored carefully for heavy antique jewellery.',
    highlights: 'Heat-protected setting for humid climates',
  },
  {
    id: 'hair-braiding',
    number: '05',
    name: 'Hair Braiding',
    category: 'Hair & Styling',
    duration: '75 min',
    price: 2800,
    summary: 'Intricate traditional jadai braiding adorned with fresh Madurai jasmine (malli poo), rose petals, and jadai billai.',
    highlights: 'Fresh flower weaving upon request',
  },
  {
    id: 'hair-spa',
    number: '06',
    name: 'Hair Spa',
    category: 'Hair & Styling',
    duration: '60 min',
    price: 1950,
    summary: 'Nourishing warm oil infusion with hibiscus, curry leaf, and aloe steam to restore natural lustre and softness.',
    highlights: 'Includes soothing scalp & shoulder massage',
  },
  {
    id: 'facial',
    number: '07',
    name: 'Facial',
    category: 'Skin & Rituals',
    duration: '75 min',
    price: 2400,
    summary: 'Botanical sandalwood, saffron, and rose-water treatment designed to brighten dull skin and refine texture.',
    highlights: 'Formulated for sensitive South Indian skin',
  },
  {
    id: 'threading',
    number: '08',
    name: 'Threading',
    category: 'Skin & Rituals',
    duration: '20 min',
    price: 150,
    summary: 'Gentle organic cotton shaping for brows, upper lip, and chin finished with cooling aloe and rose mist.',
    highlights: 'Natural arch sculpting without harsh wax',
  },
  {
    id: 'waxing',
    number: '09',
    name: 'Waxing',
    category: 'Skin & Rituals',
    duration: '45 min',
    price: 1400,
    summary: 'Low-temperature honey and chocolate peel waxing for smooth, calm skin with minimal redness.',
    highlights: 'Post-care turmeric & chamomile lotion',
  },
  {
    id: 'mehendi',
    number: '10',
    name: 'Mehendi',
    category: 'Hands & Care',
    duration: '120 min',
    price: 3500,
    summary: 'Hand-drawn organic Sojat henna featuring lotus, peacock, and temple-border motifs that stain deep maroon.',
    highlights: 'Zero chemical dyes; bridal full-arm available',
  },
  {
    id: 'manicure',
    number: '11',
    name: 'Manicure',
    category: 'Hands & Care',
    duration: '45 min',
    price: 950,
    summary: 'Warm rose-petal soak, cuticle care, almond-butter exfoliation, and glossy nail buffing or polish.',
    highlights: 'Bridal bangle-ready finish',
  },
  {
    id: 'pedicure',
    number: '12',
    name: 'Pedicure',
    category: 'Hands & Care',
    duration: '50 min',
    price: 1200,
    summary: 'Restorative vetiver and sea-salt foot bath, heel smoothing, reflexology massage, and nail care.',
    highlights: 'Relieves fatigue before wedding ceremonies',
  },
];

export interface BridalLook {
  id: string;
  title: string;
  occasion: string;
  sareePairing: string;
  floralAccent: string;
  prepTime: string;
  description: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export const BRIDAL_LOOKS: BridalLook[] = [
  {
    id: 'muhurtham',
    title: 'Muhurtham Kanchipuram',
    occasion: 'Dawn Wedding Ceremony',
    sareePairing: 'Gold & Crimson Zari Kanchipuram Silk',
    floralAccent: 'Layered Madurai Malli & Maroon Rose',
    prepTime: '3.5 Hours',
    description:
      'Timeless temple-inspired bridal artistry balancing radiant bronze skin tones, finely defined eyes, antique matha patti placement, and crisp pleat pinning that holds steady through sacred rituals.',
    image: SALON_IMAGES.bridalGold,
    imageAlt: 'South Indian bride in gold and crimson Kanchipuram silk saree wearing layered temple necklaces and fresh jasmine garland',
    objectPosition: 'object-top',
  },
  {
    id: 'jadai-craft',
    title: 'Temple Jewellery & Jadai',
    occasion: 'Classic Bridal Adornment',
    sareePairing: 'Deep Maroon Peacock Border Silk',
    floralAccent: 'Hand-woven Jasmine Poola Jadai',
    prepTime: '1.5 Hours',
    description:
      'Dense glossy braiding dressed with circular Lakshmi jadai billai, pearl drops, and tightly stitched fresh jasmine garlands engineered to stay balanced and fragrant from ceremony to feast.',
    image: SALON_IMAGES.hairBraiding,
    imageAlt: 'Close-up of traditional South Indian bridal jadai braid decorated with antique gold ornaments and fresh jasmine flowers',
    objectPosition: 'object-center',
  },
  {
    id: 'betrothal',
    title: 'Nichayathartham Grace',
    occasion: 'Betrothal & Festive Eve',
    sareePairing: 'Deep Rose & Antique Gold Silk',
    floralAccent: 'Soft Jasmine Tuck with Gold Jhumkas',
    prepTime: '2 Hours',
    description:
      'Lighter daylight-friendly glow designed for engagement portraits and intimate family ceremonies, pairing breathable sheer complexion layers with delicate rose-stained lips and sculpted pleating.',
    image: SALON_IMAGES.sareeDraping,
    imageAlt: 'South Indian woman wearing a deep rose and antique gold silk saree with crisp traditional pleats in a heritage doorway',
    objectPosition: 'object-top',
  },
  {
    id: 'mehendi-eve',
    title: 'Mehendi & Bangle Ritual',
    occasion: 'Pre-Wedding Celebration',
    sareePairing: 'Burgundy Silk with Zari Pallu',
    floralAccent: 'Fresh Jasmine Buds & Glass Bangles',
    prepTime: '2.5 Hours',
    description:
      'Bespoke organic henna storytelling featuring symmetrical lotus centres, paisley borders, and fine fingertip caps blended with traditional red, green, and gold bangle styling.',
    image: SALON_IMAGES.mehendiHands,
    imageAlt: 'Bridal hands painted with intricate lotus mehendi patterns holding a maroon gold-bordered silk saree',
    objectPosition: 'object-center',
  },
];

export type GalleryCategory = 'All' | 'Bridal' | 'Hair & Flowers' | 'Mehendi & Hands' | 'Saree Draping' | 'Rituals';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  image: string;
  caption: string;
  detail: string;
  aspect: string;
  imageClass?: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Bridal',
  'Hair & Flowers',
  'Mehendi & Hands',
  'Saree Draping',
  'Rituals',
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-1',
    title: 'Heritage Veranda Bride',
    category: 'Bridal',
    image: SALON_IMAGES.heroBride,
    caption: 'Maroon & antique gold Kanchipuram muhurtham look',
    detail: 'Balanced temple jewellery layering, delicate red bindi, and soft luminous foundation.',
    aspect: 'aspect-[4/3]',
    imageClass: 'object-right-top',
  },
  {
    id: 'g-2',
    title: 'Gold Tissue Muhurtham',
    category: 'Bridal',
    image: SALON_IMAGES.bridalGold,
    caption: 'Courtyard bridal portrait with jasmine halo',
    detail: 'Hand-pleated crimson-bordered gold silk paired with layered harams and matha patti.',
    aspect: 'aspect-[3/4]',
    imageClass: 'object-top',
  },
  {
    id: 'g-3',
    title: 'Lakshmi Jadai Billai Craft',
    category: 'Hair & Flowers',
    image: SALON_IMAGES.hairBraiding,
    caption: 'Fresh jasmine & crimson rose woven jadai',
    detail: 'Securing five graduated temple gold discs cleanly along a reinforced traditional braid.',
    aspect: 'aspect-[4/3]',
    imageClass: 'object-center',
  },
  {
    id: 'g-4',
    title: 'Lotus Bridal Mehendi',
    category: 'Mehendi & Hands',
    image: SALON_IMAGES.mehendiHands,
    caption: 'Organic Sojat henna with temple rings',
    detail: 'Slow-cured natural paste yielding a deep mahogany stain in time for the wedding morning.',
    aspect: 'aspect-[4/3]',
    imageClass: 'object-center',
  },
  {
    id: 'g-5',
    title: 'Deep Rose Silk Draping',
    category: 'Saree Draping',
    image: SALON_IMAGES.sareeDraping,
    caption: 'Precision box-pleat drape with flowing pallu',
    detail: 'Tailored waist-grip pleating and invisible pin alignment designed for effortless walking.',
    aspect: 'aspect-[3/4]',
    imageClass: 'object-top',
  },
  {
    id: 'g-6',
    title: 'Sandalwood & Saffron Ritual',
    category: 'Rituals',
    image: SALON_IMAGES.ayurvedicSpa,
    caption: 'Freshly prepared herbal facial infusions',
    detail: 'Cold-pressed rose elixir, saffron serums, hibiscus petals, and hand-ground sandalwood.',
    aspect: 'aspect-[4/3]',
    imageClass: 'object-center',
  },
];

export interface BeautyPackage {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  duration: string;
  featured?: boolean;
  includes: string[];
}

export const PACKAGES: BeautyPackage[] = [
  {
    id: 'pkg-basic',
    name: 'Basic',
    subtitle: 'Essential monthly care',
    price: 2999,
    duration: '2 Hours',
    includes: [
      'Organic eyebrow & upper-lip threading',
      'Rose & sandalwood express facial',
      'Classic manicure & hand massage',
      'Underarm & half-arm honey waxing',
    ],
  },
  {
    id: 'pkg-gold',
    name: 'Gold',
    subtitle: 'Festive glow & hair care',
    price: 6499,
    duration: '3.5 Hours',
    includes: [
      'Saffron radiance herbal facial',
      'Hibiscus oil hair spa & scalp therapy',
      'Full-arm & full-leg gentle waxing',
      'Rose-petal manicure & vetiver pedicure',
      'Traditional hair wash & sleek blow-dry',
    ],
  },
  {
    id: 'pkg-premium',
    name: 'Premium',
    subtitle: 'Engagement & family celebrations',
    price: 11999,
    duration: '4.5 Hours',
    includes: [
      'Traditional festive makeup & lash setting',
      'Kanchipuram saree pre-pleating & draping',
      'Flower-adorned hair styling or jadai braid',
      'Kumkumadi brightening facial (1 session)',
      'Bridal hand mehendi (simple front & back)',
    ],
  },
  {
    id: 'pkg-bridal',
    name: 'Bridal Special',
    subtitle: 'Complete Muhurtham sanctuary',
    price: 29500,
    duration: '2-Day Experience',
    featured: true,
    includes: [
      'HD South Indian bridal makeup & trial session',
      'Two Kanchipuram saree drapes (Muhurtham & Reception)',
      'Full jasmine poola jadai & temple jewellery setting',
      'Pre-bridal saffron facial, hair spa & body polish',
      'Full-arm organic bridal mehendi & nail care',
      'Complimentary touch-up kit for wedding day',
    ],
  },
];

export interface Beautician {
  id: string;
  name: string;
  initials: string;
  role: string;
  experience: string;
  specialty: string;
  bio: string;
}

export const BEAUTICIANS: Beautician[] = [
  {
    id: 'b-lakshmi',
    name: 'Lakshmi Narayanan',
    initials: 'LN',
    role: 'Founder & Master Bridal Artist',
    experience: '18 Years Experience',
    specialty: 'South Indian Muhurtham Makeup',
    bio: 'Trained in classical skin-prep and colour balance for rich golden undertones, having styled over 1,400 Chennai brides.',
  },
  {
    id: 'b-meenakshi',
    name: 'Meenakshi Sundaram',
    initials: 'MS',
    role: 'Senior Saree & Jadai Specialist',
    experience: '12 Years Experience',
    specialty: 'Kanchipuram Draping & Floral Braiding',
    bio: 'Known across Mylapore for feather-light Madisar and Muhurtham pleats plus tightly woven jasmine poola jadai that lasts all day.',
  },
  {
    id: 'b-ananya',
    name: 'Ananya Krishnan',
    initials: 'AK',
    role: 'Lead Herbal Skin Therapist',
    experience: '9 Years Experience',
    specialty: 'Ayurvedic Facials & Scalp Rituals',
    bio: 'Specialises in gentle saffron, sandalwood, and hibiscus formulations crafted for pre-bridal sensitivity and humidity.',
  },
  {
    id: 'b-kavitha',
    name: 'Kavitha Rajendran',
    initials: 'KR',
    role: 'Bridal Mehendi & Nail Artist',
    experience: '10 Years Experience',
    specialty: 'Traditional Temple-Motif Henna',
    bio: 'Creates freehand lotus, peacock, and deity-inspired henna using freshly sifted organic Sojat leaf powder and eucalyptus oil.',
  },
];

export interface SeasonalOffer {
  id: string;
  title: string;
  period: string;
  discountLabel: string;
  description: string;
  code: string;
  serviceMatch: string;
}

export const SEASONAL_OFFERS: SeasonalOffer[] = [
  {
    id: 'offer-wedding',
    title: 'Wedding Season Privilege',
    period: 'Valid through February 2027',
    discountLabel: 'Save ₹3,000',
    description: 'Complimentary bridesmaid saree draping and ₹3,000 off when reserving the Bridal Special Package 45 days ahead.',
    code: 'MUHURTHAM3K',
    serviceMatch: 'Bridal Special Package',
  },
  {
    id: 'offer-festival',
    title: 'Pongal & Navaratri Glow',
    period: 'Festive Season Exclusive',
    discountLabel: '15% Off',
    description: 'Enjoy 15% savings on Traditional Makeup paired with Hair Braiding and Saree Draping for temple mornings and gatherings.',
    code: 'FESTIVE15',
    serviceMatch: 'Traditional Makeup',
  },
  {
    id: 'offer-prebridal',
    title: 'Pre-Bridal Trio Ritual',
    period: 'Limited Weekly Slots',
    discountLabel: 'Save ₹1,200',
    description: 'Book our Saffron Facial, Hibiscus Hair Spa, and Vetiver Pedicure together in one calm private afternoon session.',
    code: 'HERBALTRIO',
    serviceMatch: 'Gold Package',
  },
];

export interface Testimonial {
  id: string;
  author: string;
  occasion: string;
  location: string;
  rating: number;
  quote: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    author: 'Priya Subramanian',
    occasion: 'Muhurtham Bride, October 2026',
    location: 'Adyar, Chennai',
    rating: 5,
    quote: 'Lakshmi made me look entirely like myself on my wedding morning—glowing skin, gentle kohl, and zero heavy layers. My Kanchipuram pleats stayed razor sharp through six hours of rituals.',
  },
  {
    id: 't-2',
    author: 'Divya Venkatesh',
    occasion: 'Bridal Mehendi & Reception',
    location: 'Mylapore, Chennai',
    rating: 5,
    quote: 'Kavitha drew the most delicate lotus and temple bell pattern down to my fingertips. The organic paste smelled lovely and stained a deep rich maroon by the very next afternoon.',
  },
  {
    id: 't-3',
    author: 'Sridevi Balasubramanian',
    occasion: 'Regular Herbal Care Client',
    location: 'Alwarpet, Chennai',
    rating: 5,
    quote: 'Unlike hurried city salons, Thamarai feels like visiting an unhurried sanctuary. Their sandalwood facial and warm hibiscus hair spa keep my hair soft all year round.',
  },
  {
    id: 't-4',
    author: 'Harini Natarajan',
    occasion: 'Nichayathartham & Family Draping',
    location: 'Besant Nagar, Chennai',
    rating: 5,
    quote: 'Meenakshi draped silk sarees for me, my mother, and two sisters in under an hour with such grace. Every jasmine strand was secured beautifully without pinching or slipping.',
  },
];

export const TIME_SLOTS = [
  '9:30 AM',
  '10:30 AM',
  '11:30 AM',
  '1:00 PM',
  '2:30 PM',
  '4:00 PM',
  '5:30 PM',
  '6:45 PM',
] as const;

export const BOOKING_OPTIONS = [
  ...SERVICES.map((s) => s.name),
  ...PACKAGES.map((p) => `${p.name} Package`),
];
