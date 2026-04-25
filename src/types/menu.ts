export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export const categories: Category[] = [
  { id: "platos", name: "Platos", image: "/products/la-bandera.jpg" },
  { id: "fritos", name: "Fritos", image: "/products/tostones.jpg" },
  { id: "sopas", name: "Sopas", image: "/products/sancocho.jpg" },
  { id: "especiales", name: "Especiales", image: "/products/mofongo.jpg" },
  { id: "sandwich", name: "Sandwich", image: "/products/chimi.jpg" },
  { id: "bebidas", name: "Bebidas", image: "/products/batida.jpg" },
  { id: "postres", name: "Postres", image: "/products/flan.jpg" },
];

export const products: Product[] = [
  {
    id: "la-bandera",
    name: "La Bandera",
    description: "Arroz blanco, habichuelas rojas, pollo asado al horno, ensalada fresca y tostones",
    price: 180,
    image: "/products/la-bandera.jpg",
    category: "platos",
    popular: true,
  },
  {
    id: "pollo-guisado",
    name: "Pollo Guisado",
    description: "Pollo tierno en salsa de tomate con aceitunas, pimientos, papas y arroz",
    price: 165,
    image: "/products/pollo-guisado.jpg",
    category: "platos",
  },
  {
    id: "pernil",
    name: "Pernil Asado",
    description: "Pierna de cerdo cocinada lentamente con piel crujiente, acompañada de arroz y habichuelas",
    price: 220,
    image: "/products/pernil.jpg",
    category: "platos",
    popular: true,
  },
  {
    id: "moro",
    name: "Moro de Habichuelas",
    description: "Arroz y habichuelas negras cocinados juntos, acompañado de carne guisada y tajadas",
    price: 175,
    image: "/products/moro.jpg",
    category: "platos",
  },
  {
    id: "sancocho",
    name: "Sancocho Dominicano",
    description: "Sopa tradicional de siete carnes con tubérculos, plátano, yuca y cilantro",
    price: 200,
    image: "/products/sancocho.jpg",
    category: "sopas",
    popular: true,
  },
  {
    id: "mangu",
    name: "Los Tres Golpes",
    description: "Mangú con cebollas en vinagre, queso frito, salami y huevo frito",
    price: 160,
    image: "/products/mangu.jpg",
    category: "fritos",
    popular: true,
  },
  {
    id: "tostones",
    name: "Tostones",
    description: "Plátanos verdes fritos dos veces, servidos con salsa de ajo",
    price: 80,
    image: "/products/tostones.jpg",
    category: "fritos",
  },
  {
    id: "mofongo",
    name: "Mofongo Relleno",
    description: "Plátano frito majado con chicharrón y caldo, relleno de camarones",
    price: 240,
    image: "/products/mofongo.jpg",
    category: "especiales",
    popular: true,
  },
  {
    id: "chimi",
    name: "Chimichurri",
    description: "Hamburguesa dominicana con repollo, tomate, salsa rosada en pan suave",
    price: 150,
    image: "/products/chimi.jpg",
    category: "sandwich",
  },
  {
    id: "batida",
    name: "Batida Tropical",
    description: "Jugo natural de parcha, lechoza o chinola con leche, servido frío",
    price: 60,
    image: "/products/batida.jpg",
    category: "bebidas",
  },
  {
    id: "flan",
    name: "Flan Dominicano",
    description: "Postre de natillas con caramelo, cremoso y suave",
    price: 70,
    image: "/products/flan.jpg",
    category: "postres",
  },
];
