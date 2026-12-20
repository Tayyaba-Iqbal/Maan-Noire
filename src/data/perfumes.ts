export interface FragranceNotes {
  top: string[];
  heart: string[];
  base: string[];
}

export interface PerfumeItem {
  id: string;
  indexLabel: string;
  name: string;
  inspiredBy: string;
  tagline: string;
  description: string;
  notes: FragranceNotes;
  character: string;
  image: string;
  imageAlt: string;
  layout: 'image-left' | 'image-right';
}

export interface ContactPlaceholder {
  id: 'instagram' | 'whatsapp' | 'email';
  label: string;
  placeholderValue: string;
  actionLabel: string;
  href: string | null;
}

/**
 * Central editable content store for MAAN NOIRE.
 * Replace image paths, fragrance notes, descriptions, or contact placeholders here.
 * All product images live in /public/images/perfumes/.
 */
export const BRAND_DATA = {
  brandName: 'MAAN NOIRE',
  tagline: 'THE ART OF BEING UNFORGETTABLE.',
  copyright: '© 2026 MAAN NOIRE. ALL RIGHTS RESERVED.',
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'Collection', href: '#collection' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  hero: {
    eyebrow: 'MAISON DE PARFUM',
    heading: 'MAAN NOIRE',
    tagline: 'THE ART OF BEING UNFORGETTABLE.',
    description:
      'Discover a collection of distinctive fragrances that express individuality, character and presence.',
    ctaLabel: 'EXPLORE THE COLLECTION',
    ctaHref: '#collection',
    image: '/images/perfumes/hero-maan-noire.png',
    imageAlt: 'MAAN NOIRE luxury fragrance bottle illuminated on a dark obsidian pedestal',
  },
  collectionIntro: {
    eyebrow: 'SIGNATURE LINEUP',
    heading: 'THE COLLECTION',
    subheading: 'FOUR FRAGRANCES. FOUR DISTINCT IDENTITIES.',
    notesDisclaimer: 'Proposed Creative Fragrance Profiles',
  },
  about: {
    eyebrow: 'THE HOUSE',
    heading: 'BEYOND FRAGRANCE. AN EXPRESSION OF IDENTITY.',
    paragraphs: [
      'MAAN NOIRE is a fragrance collection built around individuality, character and self-expression. Every fragrance represents a different mood, a different personality and a different story.',
      'We believe a fragrance is more than a scent. It is an expression of presence, identity and the memories we leave behind.',
    ],
  },
  contact: {
    eyebrow: 'PRIVATE CONCIERGE',
    heading: 'DISCOVER YOUR SIGNATURE.',
    description: 'Every fragrance tells a story. Let yours begin with MAAN NOIRE.',
    channels: [
      {
        id: 'instagram',
        label: 'Instagram',
        placeholderValue: 'Instagram Handle Placeholder',
        actionLabel: 'Connect via Instagram',
        href: null,
      },
      {
        id: 'whatsapp',
        label: 'WhatsApp',
        placeholderValue: '+92 316 4900089',
        actionLabel: 'Message on WhatsApp',
        href: 'https://wa.me/923164900089',
      },
      {
        id: 'email',
        label: 'Email',
        placeholderValue: 'Email Address Placeholder',
        actionLabel: 'Send an Inquiry',
        href: null,
      },
    ] as ContactPlaceholder[],
  },
} as const;

export const PERFUMES: PerfumeItem[] = [
  {
    id: 'soulmate',
    indexLabel: '01',
    name: 'SOULMATE',
    inspiredBy: '[Perfume Name]',
    tagline: 'A CONNECTION BEYOND WORDS.',
    description:
      'A captivating fragrance that celebrates warmth, intimacy and timeless elegance. Soulmate leaves an impression that feels both personal and unforgettable.',
    notes: {
      top: ['Bergamot', 'Pear'],
      heart: ['Rose', 'Jasmine'],
      base: ['Vanilla', 'Musk', 'Sandalwood'],
    },
    character: 'Warm, Romantic, Elegant.',
    image: '/images/perfumes/soulmate.png',
    imageAlt: 'MAAN NOIRE Soulmate perfume bottle in a dramatic dark luxury studio setting',
    layout: 'image-left',
  },
  {
    id: 'cash-queen',
    indexLabel: '02',
    name: 'CASH QUEEN',
    inspiredBy: '[Perfume Name]',
    tagline: 'CONFIDENCE HAS ITS OWN FRAGRANCE.',
    description:
      'Bold, glamorous and unapologetically confident. Cash Queen represents sophistication and individuality through a captivating floral and sweet character.',
    notes: {
      top: ['Mandarin', 'Red Berries'],
      heart: ['Rose', 'Peony'],
      base: ['Vanilla', 'Amber', 'White Musk'],
    },
    character: 'Bold, Feminine, Glamorous.',
    image: '/images/perfumes/cash-queen.png',
    imageAlt: 'MAAN NOIRE Cash Queen perfume bottle in a dramatic dark luxury studio setting',
    layout: 'image-right',
  },
  {
    id: 'hidden-talent',
    indexLabel: '03',
    name: 'HIDDEN TALENT',
    inspiredBy: '[Perfume Name]',
    tagline: 'NOTHING ORDINARY ABOUT YOU.',
    description:
      'An intriguing fragrance that balances refreshing freshness with a mysterious and refined character. Hidden Talent is made for those who stand apart.',
    notes: {
      top: ['Bergamot', 'Lemon'],
      heart: ['Lavender', 'Aromatic Herbs'],
      base: ['Cedarwood', 'Amber', 'Musk'],
    },
    character: 'Fresh, Mysterious, Refined.',
    image: '/images/perfumes/hidden-talent.png',
    imageAlt: 'MAAN NOIRE Hidden Talent perfume bottle in a dramatic dark luxury studio setting',
    layout: 'image-left',
  },
  {
    id: 'furious',
    indexLabel: '04',
    name: 'FURIOUS',
    inspiredBy: '[Perfume Name]',
    tagline: 'MAKE YOUR PRESENCE UNFORGETTABLE.',
    description:
      'An intense and powerful fragrance with a bold personality. Furious expresses strength, confidence and a commanding presence through its deep, sophisticated character.',
    notes: {
      top: ['Black Pepper', 'Bergamot'],
      heart: ['Leather', 'Spices'],
      base: ['Oud', 'Patchouli', 'Smoky Woods'],
    },
    character: 'Intense, Dark, Powerful.',
    image: '/images/perfumes/furious.png',
    imageAlt: 'MAAN NOIRE Furious perfume bottle in a dramatic dark luxury studio setting',
    layout: 'image-right',
  },
];
