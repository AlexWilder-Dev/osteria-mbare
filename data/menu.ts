export type DietaryTag = 'V' | 'VG' | 'GF'

export interface MenuItem {
  name: string
  description: string
  price: string
  dietary?: DietaryTag[]
  featured?: boolean
  image?: string
}

export interface MenuCategory {
  id: string
  label: string
  items: MenuItem[]
}

export const MENU: MenuCategory[] = [
  {
    id: 'antipasti',
    label: 'Antipasti',
    items: [
      {
        name: 'Arancini al Ragù',
        description: 'Crispy risotto balls stuffed with slow-cooked beef ragù, finished with a rich tomato sauce',
        price: '£9',
        featured: true,
        image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400&q=80',
      },
      {
        name: 'Burrata e Pomodori',
        description: 'Creamy burrata with heritage tomatoes, basil oil, and toasted sourdough',
        price: '£12',
        dietary: ['V', 'GF'],
        image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
      },
      {
        name: 'Nduja Bruschetta',
        description: 'Grilled sourdough topped with fiery Calabrian nduja, stracciatella and honey',
        price: '£10',
        featured: true,
        image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&q=80',
      },
      {
        name: 'Calamari Fritti',
        description: 'Lightly battered squid with lemon aioli and chilli flakes',
        price: '£11',
        image: 'https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&q=80',
      },
    ],
  },
  {
    id: 'pasta',
    label: 'Pasta',
    items: [
      {
        name: 'Pappardelle al Ragù',
        description: 'Hand-rolled pappardelle with 12-hour braised beef and pork ragù, aged Parmigiano',
        price: '£16',
        featured: true,
        image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400&q=80',
      },
      {
        name: 'Rigatoni all\'Nduja',
        description: 'Rigatoni with spicy nduja, San Marzano tomatoes, mascarpone and fresh basil',
        price: '£15',
        featured: true,
        image: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400&q=80',
      },
      {
        name: 'Tagliatelle al Limone',
        description: 'Fresh tagliatelle with Amalfi lemon butter, asparagus and pecorino',
        price: '£14',
        dietary: ['V'],
        image: 'https://images.unsplash.com/photo-1527574311754-da8d05be9c7c?w=400&q=80',
      },
      {
        name: 'Cacio e Pepe',
        description: 'Tonnarelli pasta with aged Pecorino Romano and freshly cracked black pepper',
        price: '£13',
        dietary: ['V'],
        image: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=400&q=80',
      },
    ],
  },
  {
    id: 'secondi',
    label: 'Secondi',
    items: [
      {
        name: 'Pollo alla Diavola',
        description: 'Spatchcocked free-range chicken, marinated in chilli, rosemary and lemon, grilled over charcoal',
        price: '£22',
        dietary: ['GF'],
        image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c4?w=400&q=80',
      },
      {
        name: 'Branzino al Forno',
        description: 'Whole baked sea bass with capers, olives, cherry tomatoes and white wine',
        price: '£24',
        dietary: ['GF'],
        image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80',
      },
      {
        name: 'Melanzane alla Parmigiana',
        description: 'Layers of aubergine, San Marzano tomatoes, basil and melted fior di latte',
        price: '£16',
        dietary: ['V', 'GF'],
        image: 'https://images.unsplash.com/photo-1592415486689-125cbbfcbee2?w=400&q=80',
      },
    ],
  },
  {
    id: 'dolci',
    label: 'Dolci',
    items: [
      {
        name: 'Tiramisù della Casa',
        description: 'Classic house tiramisù with Savoiardi, espresso, Marsala and mascarpone cream',
        price: '£8',
        featured: true,
        image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80',
      },
      {
        name: 'Panna Cotta al Limone',
        description: 'Silky lemon panna cotta with seasonal berry compote',
        price: '£7',
        dietary: ['V', 'GF'],
        image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80',
      },
      {
        name: 'Bomboloni',
        description: 'Warm Italian doughnuts filled with Nutella, dusted with cinnamon sugar',
        price: '£7',
        dietary: ['V'],
        image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80',
      },
    ],
  },
  {
    id: 'drinks',
    label: 'Drinks',
    items: [
      {
        name: 'Aperol Spritz',
        description: 'Aperol, Prosecco, soda, orange — the Italian aperitivo classic',
        price: '£10',
        dietary: ['V', 'VG'],
        image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&q=80',
      },
      {
        name: 'Mbare Negroni',
        description: 'House twist on the classic: gin, Campari, sweet vermouth, orange bitters',
        price: '£11',
        featured: true,
        image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80',
      },
      {
        name: 'Limoncello Spritz',
        description: 'Limoncello, Prosecco, elderflower, fresh mint and soda',
        price: '£10',
        dietary: ['V', 'VG'],
        image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400&q=80',
      },
      {
        name: 'Espresso Martini',
        description: 'Vodka, Kahlúa, fresh espresso, vanilla — shaken hard and served ice cold',
        price: '£12',
        featured: true,
        image: 'https://images.unsplash.com/photo-1616689240333-5a1c8d36e5b1?w=400&q=80',
      },
    ],
  },
]
