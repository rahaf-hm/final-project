// مصفوفة المنتجات والدالة الخاصة بالبحث عن المنتج

let products = [
  {
    id: "flora",
    name: "FLORA",
    price: 125,
    image: "FLORA.jpeg",
    category: "women",
    bestSeller: true,
    description: "A soft and romantic floral scent designed for everyday elegance.",
    notes: ["Jasmine", "Peony", "White Musk"]
  },
  {
    id: "gold",
    name: "GOLD",
    price: 150,
    image: "GOLD.jpeg",
    category: "women",
    bestSeller: true,
    description: "A warm, radiant fragrance that leaves a luxurious impression.",
    notes: ["Vanilla", "Amber", "Sweet Orange"]
  },
  {
    id: "miel",
    name: "MIEL",
    price: 130,
    image: "MIEL.jpeg",
    category: "women",
    bestSeller: false,
    description: "A sweet honey blend balanced with soft floral undertones.",
    notes: ["Wild Honey", "Orange Blossom", "Caramel"]
  },
  {
    id: "mist",
    name: "MIST",
    price: 110,
    image: "MIST.jpeg",
    category: "men",
    bestSeller: false,
    description: "A fresh and airy fragrance inspired by cool morning breeze.",
    notes: ["Sea Salt", "Bergamot", "Cedarwood"]
  },
  {
    id: "noir",
    name: "NOIR",
    price: 145,
    image: "NOIR.jpeg",
    category: "men",
    bestSeller: true,
    description: "A deep and mysterious evening scent with bold spicy notes.",
    notes: ["Black Pepper", "Leather", "Patchouli"]
  },
  {
    id: "oud",
    name: "OUD",
    price: 165,
    image: "OUD.jpeg",
    category: "men",
    bestSeller: true,
    description: "A rich oriental fragrance crafted around classic smoky oud.",
    notes: ["Agarwood", "Saffron", "Sandalwood"]
  },
  {
    id: "rose",
    name: "ROSE",
    price: 135,
    image: "ROSE.jpeg",
    category: "women",
    bestSeller: false,
    description: "A timeless bouquet of fresh roses with a delicate finish.",
    notes: ["Damask Rose", "Pink Pepper", "Soft Musk"]
  },
  {
    id: "wood",
    name: "WOOD",
    price: 140,
    image: "WOOD.jpeg",
    category: "men",
    bestSeller: false,
    description: "An earthy, grounded fragrance built on warm natural woods.",
    notes: ["Vetiver", "Cedar", "Oakmoss"]
  }
];

function getProduct(id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }
  return null;
}