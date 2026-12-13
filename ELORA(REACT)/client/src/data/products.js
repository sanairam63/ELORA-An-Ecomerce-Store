// The 12 ELORA products (same list as the database seed in seed/seed.ts).
// Retinol Night Serum is a Serum so the sidebar counts match: Serums 4, Moisturizers 3, Cleansers 2, Treatments 2, Gift Sets 1.
const img = (id, w = 800) => `https://images.unsplash.com/${id}?w=${w}`;

export const products = [
  { id: 1, name: 'Radiance Vitamin C Serum', category: 'Serums', price: 68, oldPrice: 82, tag: 'New', skinConcerns: ['Brightening'],
    image: img('photo-1620916566398-39f1143ab7be'),
    description: 'A brightening daily serum powered by 15% stabilised Vitamin C, ferulic acid, and Vitamin E. Visibly evens tone, fades dark spots, and restores a lit-from-within glow.',
    ingredients: ['15% Vitamin C — brightens and evens tone', 'Ferulic Acid — stabilises and boosts antioxidants', 'Vitamin E — nourishes and protects', 'Hyaluronic Acid — draws in moisture'] },
  { id: 2, name: 'Hydra Silk Moisturizer', category: 'Moisturizers', price: 54, skinConcerns: ['Hydration'],
    image: img('/images/hydrasilk.jpg'), description: 'A lightweight, silky moisturizer that keeps skin soft and hydrated all day without a heavy finish.' },
  { id: 3, name: 'Velvet Cleansing Balm', category: 'Cleansers', price: 42, tag: 'Bestseller', skinConcerns: ['Sensitivity'],
    image: img('photo-1608248543803-ba4f8c70ae0b'), description: 'A melt-away balm that lifts makeup and daily impurities while leaving skin comfortable and calm.' },
  { id: 4, name: 'Overnight Recovery Oil', category: 'Treatments', price: 76, skinConcerns: ['Anti-Aging', 'Hydration'],
    image: img('photo-1601049541289-9b1b7bbbfe19'), description: 'A nourishing night oil that supports skin while you sleep, for a smoother, more supple look by morning.' },
  { id: 5, name: 'Niacinamide Clarity Serum', category: 'Serums', price: 58, skinConcerns: ['Brightening'],
    image: img('photo-1611930022073-b7a4ba5fcccd'), description: 'A clarifying serum that helps refine the look of pores and balance an uneven complexion.' },
  { id: 6, name: 'Rosewater Day Cream', category: 'Moisturizers', price: 48, tag: 'New', skinConcerns: ['Hydration', 'Sensitivity'],
    image: img('photo-1598452963314-b09f397a5c48'), description: 'A gentle day cream with a soft rose scent that comforts and hydrates sensitive skin.' },
  { id: 7, name: 'Gentle Foaming Cleanser', category: 'Cleansers', price: 36, skinConcerns: ['Sensitivity'],
    image: img('photo-1556228578-8c89e6adf883'), description: 'A soft foaming cleanser that removes impurities without leaving skin tight or dry.' },
  { id: 8, name: 'Retinol Night Serum', category: 'Serums', price: 92, skinConcerns: ['Anti-Aging'],
    image: img('/images/retinol.jpg'), description: 'A night-time retinol serum designed to visibly smooth fine lines and improve skin texture.' },
  { id: 9, name: 'The ELORA Ritual Set', category: 'Gift Sets', price: 148, tag: 'Bestseller', skinConcerns: ['Hydration', 'Brightening'],
    image: img('photo-1571781926291-c477ebfd024b'), description: 'Our signature ritual in one beautifully boxed set — the perfect introduction or gift.' },
  { id: 10, name: 'Hyaluronic Plumping Serum', category: 'Serums', price: 62, skinConcerns: ['Hydration', 'Anti-Aging'],
    image: img('photo-1617897903246-719242758050'), description: 'A deeply hydrating serum that leaves skin looking plump, dewy and refreshed.' },
  { id: 11, name: 'Barrier Repair Balm', category: 'Moisturizers', price: 44, skinConcerns: ['Sensitivity'],
    image: img('photo-1620916297397-a4a5402a3c6c'), description: 'A rich, protective balm that helps support a stressed or sensitive skin barrier.' },
  { id: 12, name: 'Overnight Lip Mask', category: 'Treatments', price: 28, skinConcerns: ['Hydration'],
    image: img('photo-1631730359585-38a4935cbec4'), description: 'A cushiony overnight mask that leaves lips soft, smooth and comfortable.' },
];

export const CATEGORIES = ['Serums', 'Moisturizers', 'Cleansers', 'Treatments', 'Gift Sets'];
export const CONCERNS = ['Hydration', 'Brightening', 'Anti-Aging', 'Sensitivity'];
export const SIZES = ['30 ml', '50 ml', '100 ml'];

export const PRICE_RANGES = [
  { id: 'under40', label: 'Under $40', test: (p) => p < 40 },
  { id: '40-70', label: '$40 – $70', test: (p) => p >= 40 && p < 70 },
  { id: '70-100', label: '$70 – $100', test: (p) => p >= 70 && p <= 100 },
  { id: 'over100', label: 'Over $100', test: (p) => p > 100 },
];

export const HOW_TO_USE = {
  Serums: 'Apply 3–4 drops to clean, dry skin before moisturiser. Follow with SPF in the morning.',
  Moisturizers: 'Apply to clean skin morning and night, after serum. Gently massage until absorbed.',
  Cleansers: 'Massage onto damp skin, then rinse thoroughly with lukewarm water. Use morning and night.',
  Treatments: 'Apply a small amount as the last step of your evening routine. Patch test first.',
  'Gift Sets': 'Follow the step-by-step guide included in the box for a complete ritual.',
};

// Starting reviews (new reviews are added to React state at runtime)
export const initialReviews = {
  1: [
    { id: 'r1', name: 'Ayesha K.', rating: 5, title: 'The glow is real.', date: '2 weeks ago',
      text: "I've tried countless Vitamin C serums and this is by far the best. No irritation, no stickiness, and after 3 weeks my dark spots have visibly faded." },
    { id: 'r2', name: 'Sana M.', rating: 4, title: 'Lovely texture', date: '1 month ago',
      text: 'Absorbs quickly and layers well under moisturiser. Noticeably brighter skin in a few weeks.' },
  ],
  2: [
    { id: 'r3', name: 'Hira S.', rating: 5, title: 'Perfect for daily use', date: '3 weeks ago',
      text: 'Light, soft and never greasy. My skin feels comfortable all day.' },
  ],
};
