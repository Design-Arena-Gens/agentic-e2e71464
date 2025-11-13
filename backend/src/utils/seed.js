import Food from '../models/Food.js';
import Remedy from '../models/Remedy.js';

const foods = [
  {
    name: 'Kitchari',
    description:
      'A comforting Ayurvedic dish made with mung dal and rice, ideal for balancing all doshas and supporting digestion.',
    benefits: [
      'Supports gentle detoxification',
      'Balances Vata and Pitta doshas',
      'Easy to digest and nourishing',
    ],
    nutrients: ['Protein', 'Fiber', 'B Vitamins'],
    ingredients: ['Split mung dal', 'Basmati rice', 'Ghee', 'Turmeric', 'Cumin'],
    diseases: ['diabetes', 'digestive issues'],
    isFeatured: true,
    image:
      'https://images.unsplash.com/photo-1604908177420-0e7f01d9677b?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Tulsi Ginger Tea',
    description:
      'A warming herbal infusion that boosts immunity and calms the mind with holy basil and fresh ginger.',
    benefits: [
      'Supports respiratory health',
      'Reduces stress and anxiety',
      'Boosts immune response',
    ],
    nutrients: ['Antioxidants'],
    ingredients: ['Tulsi leaves', 'Fresh ginger', 'Raw honey', 'Lemon'],
    diseases: ['cold', 'flu', 'stress'],
    isFeatured: true,
    image:
      'https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Ragi Porridge',
    description:
      'A calcium-rich millet porridge that is grounding and supports bone health while balancing Kapha.',
    benefits: ['Strengthens bones', 'Supports sustained energy', 'Balances blood sugar'],
    nutrients: ['Calcium', 'Iron', 'Protein'],
    ingredients: ['Ragi flour', 'Almond milk', 'Cardamom', 'Palm sugar'],
    diseases: ['osteoporosis', 'diabetes'],
    isFeatured: false,
    image:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Ashwagandha Golden Milk',
    description:
      'A soothing bedtime tonic brewed with adaptogenic herbs to calm the nervous system and improve sleep.',
    benefits: ['Reduces cortisol', 'Enhances sleep quality', 'Supports nervous system'],
    nutrients: ['Antioxidants'],
    ingredients: ['Ashwagandha powder', 'Turmeric', 'Almond milk', 'Nutmeg'],
    diseases: ['stress', 'insomnia'],
    isFeatured: false,
    image:
      'https://images.unsplash.com/photo-1509043759401-136742328bb3?auto=format&fit=crop&w=800&q=80',
  },
  {
    name: 'Cumin Coriander Fennel Water',
    description:
      'A gentle digestive infusion brewed with the classic Ayurvedic CCF trio to balance bloating and sluggish digestion.',
    benefits: [
      'Improves digestion',
      'Reduces bloating',
      'Supports liver detoxification',
    ],
    nutrients: ['Antioxidants'],
    ingredients: ['Cumin seeds', 'Coriander seeds', 'Fennel seeds'],
    diseases: ['digestive issues'],
    isFeatured: false,
    image:
      'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?auto=format&fit=crop&w=800&q=80',
  },
];

const remedies = [
  {
    title: 'Turmeric Honey Paste',
    description: 'Mix equal parts organic turmeric powder and raw honey.',
    use: 'Take 1 teaspoon daily to boost immunity and reduce inflammation.',
    diseases: ['cold', 'arthritis', 'flu'],
  },
  {
    title: 'Triphala Night Tonic',
    description:
      'Combine 1 teaspoon Triphala powder in warm water and drink before bed.',
    use: 'Supports digestion, detoxification, and gentle colon cleansing.',
    diseases: ['constipation', 'digestive issues'],
  },
  {
    title: 'Neem Tulsi Detox Juice',
    description:
      'Blend neem leaves, tulsi leaves, cucumber, and lemon for a cleansing morning tonic.',
    use: 'Helps purify blood and support skin health.',
    diseases: ['skin disorders', 'acne'],
  },
];

let seeded = false;

const seedDatabase = async () => {
  if (seeded) {
    return;
  }

  const foodCount = await Food.countDocuments();
  if (foodCount === 0) {
    await Food.insertMany(foods);
  }

  const remedyCount = await Remedy.countDocuments();
  if (remedyCount === 0) {
    await Remedy.insertMany(remedies);
  }

  seeded = true;
};

export default seedDatabase;
