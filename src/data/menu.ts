export type MenuCategory = 'Starters' | 'Main Course' | 'Desserts' | 'Beverages';

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategory;
  image: string;
  popular?: boolean;
}

const px = (id: number, file: string, w = 800) =>
  `https://images.pexels.com/photos/${id}/${file}?auto=compress&cs=tinysrgb&w=${w}`;

export const MENU_ITEMS: Dish[] = [
  {
    id: 's1',
    name: 'Golden Saffron Croquettes',
    description: 'Crisp saffron tapas garnished with micro herbs, served on a warm garlic aioli.',
    price: 620,
    category: 'Starters',
    image: px(24186303, 'pexels-photo-24186303.jpeg'),
    popular: true,
  },
  {
    id: 's2',
    name: 'Smoked Quail & Fig',
    description: 'Slow-smoked quail glazed in aged balsamic, paired with roasted black figs.',
    price: 780,
    category: 'Starters',
    image: px(24246212, 'pexels-photo-24246212.jpeg'),
  },
  {
    id: 's3',
    name: 'Chilled Crab & Citrus',
    description: 'Fresh crab meat served in a citrus shell with yuzu pearls and sea salt.',
    price: 840,
    category: 'Starters',
    image: px(28616665, 'pexels-photo-28616665.jpeg'),
    popular: true,
  },
  {
    id: 'm1',
    name: 'Herb-Roasted Country Chicken',
    description: 'Whole free-range chicken roasted over embers with rosemary jus and thyme.',
    price: 1450,
    category: 'Main Course',
    image: px(24186393, 'pexels-photo-24186393.jpeg'),
    popular: true,
  },
  {
    id: 'm2',
    name: 'Char-Grilled Wagyu Steak',
    description: 'Prime wagyu seared to perfection, smoked salt crust, truffle butter finish.',
    price: 1890,
    category: 'Main Course',
    image: px(8112966, 'pexels-photo-8112966.jpeg'),
  },
  {
    id: 'm3',
    name: 'Butter-Poached Sea Bass',
    description: 'Line-caught sea bass in champagne butter, served with fennel and caviar.',
    price: 1560,
    category: 'Main Course',
    image: px(27381527, 'pexels-photo-27381527.jpeg'),
  },
  {
    id: 'd1',
    name: 'Molten Gold Fondant',
    description: 'Warm dark chocolate fondant with a liquid gold core and vanilla bean cream.',
    price: 620,
    category: 'Desserts',
    image: px(28561584, 'pexels-photo-28561584.jpeg'),
    popular: true,
  },
  {
    id: 'd2',
    name: 'Midnight Chocolate Jar',
    description: 'Layered 70% chocolate mousse, cocoa soil and caramel shards in a rustic jar.',
    price: 580,
    category: 'Desserts',
    image: px(29978685, 'pexels-photo-29978685.jpeg'),
  },
  {
    id: 'd3',
    name: 'Matcha Yuzu Sponge',
    description: 'Airy ceremonial matcha sponge with yuzu curd and white chocolate snow.',
    price: 540,
    category: 'Desserts',
    image: px(39692079, 'pexels-photo-39692079.jpeg'),
  },
  {
    id: 'b1',
    name: 'Smoked Rosemary Sour',
    description: 'Oak-smoked whiskey, rosemary syrup and citrus, finished with a torched sprig.',
    price: 560,
    category: 'Beverages',
    image: px(29748124, 'pexels-photo-29748124.jpeg'),
    popular: true,
  },
  {
    id: 'b2',
    name: 'Holy Basil Fizz',
    description: 'Crushed basil, elderflower and sparkling water over hand-carved ice.',
    price: 490,
    category: 'Beverages',
    image: px(6416555, 'pexels-photo-6416555.jpeg'),
  },
  {
    id: 'b3',
    name: 'Vintage Whiskey Reserve',
    description: 'A 21-year single malt, poured tableside over a single glacier-cut cube.',
    price: 780,
    category: 'Beverages',
    image: px(12032520, 'pexels-photo-12032520.jpeg'),
  },
];

export const CATEGORIES: Array<'All' | MenuCategory> = [
  'All',
  'Starters',
  'Main Course',
  'Desserts',
  'Beverages',
];
