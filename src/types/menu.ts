export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular?: boolean;
  spicy?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export const categories: Category[] = [
  { id: "all", name: "Todo", icon: "layout-grid" },
  { id: "tacos", name: "Tacos", icon: "taco" },
  { id: "ceviches", name: "Ceviches", icon: "shrimp" },
  { id: "burgers", name: "Burgers", icon: "sandwich" },
  { id: "platos", name: "Platos", icon: "fish" },
  { id: "bebidas", name: "Bebidas", icon: "cup-soda" },
];

export const products: Product[] = [
  {
    id: "tacos-pescado",
    name: "Tacos de Pescado",
    description: "2 tacos con filete empanizado, repollo, pico de gallo y salsa chipotle",
    price: 85,
    image: "/products/tacos-pescado.jpg",
    category: "tacos",
    popular: true,
  },
  {
    id: "tacos-camaron",
    name: "Tacos de Camarón",
    description: "2 tacos con camarón empanizado, aguacate, salsa tártara y repollo",
    price: 95,
    image: "/products/ceviche-camaron.jpg",
    category: "tacos",
    popular: true,
  },
  {
    id: "ceviche-camaron",
    name: "Ceviche de Camarón",
    description: "Camarón fresco marinado en limón con cebolla morada, cilantro, pepino y aguacate",
    price: 120,
    image: "/products/ceviche-camaron.jpg",
    category: "ceviches",
    popular: true,
    spicy: true,
  },
  {
    id: "coctel-camaron",
    name: "Cóctel de Camarón",
    description: "Camarón pochado en salsa cóctel con aguacate, limón y galletas saladas",
    price: 135,
    image: "/products/coctel-camaron.jpg",
    category: "ceviches",
  },
  {
    id: "burger-pescado",
    name: "Fish Burger",
    description: "Hamburguesa con filete de pescado empanizado, lechuga, tomate, pepinillos y salsa tártara",
    price: 110,
    image: "/products/burger-pescado.jpg",
    category: "burgers",
    popular: true,
  },
  {
    id: "fish-chips",
    name: "Fish & Chips",
    description: "Filete de pescado en tempura con papas fritas gruesas, guisantes y salsa tártara",
    price: 130,
    image: "/products/fish-chips.jpg",
    category: "platos",
  },
  {
    id: "filete-parrilla",
    name: "Filete a la Parrilla",
    description: "Filete de pescado blanco a la parrilla con mantequilla de hierbas, arroz y vegetales",
    price: 155,
    image: "/products/filete-parrilla.jpg",
    category: "platos",
  },
  {
    id: "calamares-fritos",
    name: "Calamares Fritos",
    description: "Aros de calamar empanizados servidos con limón y salsa tártara",
    price: 95,
    image: "/products/calamares-fritos.jpg",
    category: "platos",
    popular: true,
  },
  {
    id: "sopa-mariscos",
    name: "Sopa de Mariscos",
    description: "Sopa caliente con camarón, pescado, mejillones, jaiba y vegetales en caldo de tomate",
    price: 145,
    image: "/products/sopa-mariscos.jpg",
    category: "platos",
    spicy: true,
  },
  {
    id: "pasta-camaron",
    name: "Pasta al Camarón",
    description: "Fettuccine en salsa cremosa con camarones y vieiras, parmesano y perejil",
    price: 165,
    image: "/products/pasta-camaron.jpg",
    category: "platos",
    popular: true,
  },
  {
    id: "agua-jamaica",
    name: "Agua de Jamaica",
    description: "Refrescante agua de flor de jamaica natural, servida bien fría",
    price: 35,
    image: "/products/agua-jamaica.jpg",
    category: "bebidas",
  },
];
