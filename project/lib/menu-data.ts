export const menuCategories = [
  {
    id: 'basicas',
    name: 'BÁSICAS',
    price: 2.5,
    items: [
      { name: 'Queso', description: '' },
      { name: 'Queso con Plátano', description: '' },
      { name: 'Vegana', description: 'Zanahoria con Plátano' },
      { name: 'Jamón y Queso', description: '' },
      { name: 'Dominó', description: 'Zanahoria con Queso' },
    ],
  },
  {
    id: 'tradicionales',
    name: 'TRADICIONALES',
    price: 3,
    items: [
      { name: 'Pollo', description: '100% Pechuga de Pollo' },
      { name: 'Cazón', description: 'No Raya, Cazón de Verdad' },
      { name: 'Cazón y Plátano', description: '' },
      { name: 'Cazón y Queso Blanco', description: '' },
      { name: 'Pollo y Plátano', description: '' },
      { name: 'Pollo y Queso Blanco', description: '' },
      { name: 'Guayanés', description: '' },
    ],
  },
  {
    id: 'especiales',
    name: 'ESPECIALES',
    price: 3.5,
    items: [
      { name: 'Queso de Cabra', description: '' },
      { name: 'Molida', description: '100% Carne de Primera - Magra' },
      { name: 'Mechada', description: '100% Carne de Primera - Magra' },
      { name: 'Pabellón', description: '' },
      { name: 'Pabellón Oriental', description: '' },
      { name: 'Queso Amarillo', description: 'Brosso Toronjoy' },
      { name: 'Cazón, Plátano y Queso Blanco', description: '' },
      { name: 'Pollo, Plátano y Queso Blanco', description: '' },
    ],
  },
  {
    id: 'vergatarias',
    name: 'VERGATARIAS',
    price: 4,
    items: [
      { name: 'Camarón', description: '' },
      { name: 'Mejillón', description: '' },
      { name: 'Guacuco', description: '' },
      { name: 'Pepitona', description: '' },
      { name: 'Catira', description: 'Pollo con Amarillo Brosso Toronjoy' },
      { name: 'Pelúa', description: 'Carne Mechada con Amarillo Brosso Toronjoy' },
      { name: 'Chorizo Carupanero', description: 'Carupanero de Verdad' },
      { name: 'Morcilla Carupanera', description: 'Carupanera de Verdad' },
    ],
  },
  {
    id: 'triple-vergatarias',
    name: 'TRIPLE VERGATARIAS',
    price: 4.5,
    items: [
      { name: 'Mejillón - Guacuco - Pepitona', description: '' },
      { name: 'Mejillón - Guacuco - Camarón', description: '' },
      { name: 'Pepitona - Amarillo', description: 'Brosso Toronjoy' },
      { name: 'Morcilla - Plátano - Queso', description: '' },
      { name: 'Plátano - O Blanco - Amarillo', description: 'Brosso Toronjoy' },
      { name: 'Solomo', description: '' },
      { name: 'Asado', description: '' },
      { name: 'Salchicha Plumrose', description: '' },
    ],
  },
  {
    id: 'premium',
    name: 'EMPANADAS PREMIUM',
    price: 5.5,
    items: [
      { name: 'Morcilla con Camarón', description: '' },
      { name: 'Asado Negro con Amarillo', description: 'Brosso Toronjoy' },
      { name: 'Guayanés con Tocineta', description: '' },
      { name: 'Salchicha Plumrose con Salsitas', description: '' },
      { name: 'Sirirín - Tocineta - Amarillo', description: 'Brosso Toronjoy' },
      { name: 'Parrilla - Chorizo - Solomo', description: '' },
      { name: 'Carupanazo - Chorizo - Morcilla', description: '' },
    ],
  },
];

export const drinksMenu = [
  {
    category: 'Café',
    items: [
      { name: 'Café Grano de Especialidad', description: 'Las Haciendas', price: 0 },
      { name: 'Guayoyo / Americano', description: '', price: 2 },
      { name: 'Café con Leche', description: '', price: 3 },
      { name: 'Café con Leche Descremada', description: '', price: 3 },
      { name: 'Deslactosada', description: '', price: 0 },
    ],
  },
  {
    category: 'Malta',
    items: [
      { name: 'Malta 222ml', description: 'Solo en Locales', price: 2 },
      { name: 'Malta 250ml', description: 'Solo Delivery y Pick-up', price: 2.5 },
      { name: 'Malta 1.5L', description: 'Solo Delivery y Pick-up', price: 5 },
    ],
  },
  {
    category: 'Agua y Té',
    items: [
      { name: 'Agua 335ml', description: '', price: 1.5 },
      { name: 'Té de la Casa', description: 'Frutos Rojos - Disponible solo en El Bosque', price: 2 },
    ],
  },
  {
    category: 'Sparkling Minalba',
    items: [
      { name: 'Sparkling Minalba 500ml', description: 'Original y Limón', price: 3 },
    ],
  },
  {
    category: 'Soda Petrichor',
    items: [
      { name: 'Soda Petrichor', description: 'Original, Limón y Toronja - Disponible solo en El Bosque', price: 3 },
    ],
  },
  {
    category: 'Jugos Naturales',
    items: [
      { name: 'Jugo Natural Embotellado 400ml', description: 'Papillón con Limón - Limón, Piña y Menta, Fresa, Mora y Limón - Parchita, Mango y Piña', price: 4 },
      { name: 'Jugo Natural Embotellado 350ml', description: 'Fresa, Piña, Melón y Limón - Libre de Azúcar', price: 4 },
    ],
  },
  {
    category: 'Té Lipton',
    items: [
      { name: 'Té Lipton', description: 'Limón, Durazno y Té Verde', price: 3.5 },
    ],
  },
  {
    category: 'Refrescos',
    items: [
      { name: 'Refrescos 355ml', description: 'Solo en Locales - Pepsi, Golden, 7up, Kolita, Piña, Uva, Manzanita, Naranja, Coca-Cola, Hit: Chinotto, Frescolita, Uva, Naranja', price: 2 },
      { name: 'Refrescos 355ml', description: 'Solo Delivery y Pick-up - Coca-Cola, Hit: Chinotto, Frescolita, Naranja', price: 2.5 },
    ],
  },
  {
    category: 'Pepsi y Gatorade',
    items: [
      { name: 'Pepsi Light de Lata 330ml', description: '', price: 2.5 },
      { name: 'Gatorade 500ml', description: 'Mandarina - Frutos Rojos', price: 3.5 },
    ],
  },
  {
    category: 'Yukery',
    items: [
      { name: 'Yukery Botella 250ml', description: 'Durazno, Pera y Naranja', price: 2 },
      { name: 'Yukery Lata 355ml', description: 'Manzana y Durazno', price: 3 },
    ],
  },
];

export const combos = [
  {
    name: '10 Mini Empanadas Congeladas',
    description: 'Queso, Queso con Plátano y Vegana',
    price: 5,
  },
  {
    name: '10 Mini Empanadas Congeladas',
    description: 'Mechada, Molida, Pollo y Cazón',
    price: 6,
  },
  {
    name: '10 Mini Empanadas Congeladas',
    description: 'Camarón, Chorizo Carupanero y Morcilla Carupanera',
    price: 8,
  },
  {
    name: '25 Mini Empanadas Congeladas',
    description: 'Queso, Queso con Plátano y Vegana',
    price: 10,
  },
  {
    name: '25 Mini Empanadas Congeladas',
    description: 'Mechada, Molida, Pollo y Cazón',
    price: 13,
  },
  {
    name: '25 Mini Empanadas Congeladas',
    description: 'Camarón, Chorizo Carupanero y Morcilla Carupanera',
    price: 15,
  },
];

export const extras = [
  { name: 'Salsa de Ajo', price: 2 },
  { name: 'Picante', price: 2 },
  { name: 'Suero Picante del @maestroajicero', price: 2 },
];

export const schedule = {
  weekdays: {
    days: 'Lunes a Jueves',
    hours: '7AM - 2PM',
  },
  weekend: {
    days: 'Viernes y Sábado',
    hours: '7AM - 8PM',
  },
  sunday: {
    days: 'Domingo',
    hours: '7AM - 5PM',
  },
};
