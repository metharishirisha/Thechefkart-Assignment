export interface Ingredient {
  name: string;
  quantity: string;
}

export interface Dish {
  id: number;
  name: string;
  description: string;
  image: string;
  mealType: 'STARTER' | 'MAIN COURSE' | 'DESSERT' | 'SIDES';
  type: 'VEG' | 'NON-VEG';
  ingredients: Ingredient[];
  price: number;
}

export const dishes: Dish[] = [
  // STARTERS
  {
    id: 1,
    name: "Paneer Tikka",
    description: "Marinated cottage cheese cubes grilled to perfection with aromatic spices.",
    image: "https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=300",
    mealType: "STARTER",
    type: "VEG",
    price: 280,
    ingredients: [
      { name: "Paneer", quantity: "250g" },
      { name: "Yogurt", quantity: "1/2 cup" },
      { name: "Ginger-Garlic Paste", quantity: "2 tbsp" },
      { name: "Garam Masala", quantity: "1 tsp" }
    ]
  },
  {
    id: 2,
    name: "Chicken Malai Tikka",
    description: "Creamy and tender chicken pieces marinated in cashew paste and spices.",
    image: "https://images.pexels.com/photos/8112359/pexels-photo-8112359.jpeg?auto=compress&cs=tinysrgb&w=300",
    mealType: "STARTER",
    type: "NON-VEG",
    price: 320,
    ingredients: [
      { name: "Chicken Breast", quantity: "500g" },
      { name: "Cashew Paste", quantity: "3 tbsp" },
      { name: "Cream", quantity: "1/4 cup" },
      { name: "White Pepper", quantity: "1/2 tsp" }
    ]
  },
  {
    id: 3,
    name: "Vegetable Spring Rolls",
    description: "Crispy rolls filled with fresh vegetables and served with sweet chili sauce.",
    image: "https://images.pexels.com/photos/5419336/pexels-photo-5419336.jpeg?auto=compress&cs=tinysrgb&w=300",
    mealType: "STARTER",
    type: "VEG",
    price: 220,
    ingredients: [
      { name: "Cabbage", quantity: "1 cup" },
      { name: "Carrot", quantity: "1 large" },
      { name: "Spring Roll Sheets", quantity: "8 pieces" },
      { name: "Sweet Chili Sauce", quantity: "2 tbsp" }
    ]
  },

  // MAIN COURSE
  {
    id: 4,
    name: "Kadhai Paneer",
    description: "Paneer cubes in spicy onion gravy with onions and capsicum cubes.",
    image: "https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=300",
    mealType: "MAIN COURSE",
    type: "VEG",
    price: 340,
    ingredients: [
      { name: "Paneer", quantity: "300g" },
      { name: "Onion", quantity: "2 large" },
      { name: "Capsicum", quantity: "2 medium" },
      { name: "Tomato Puree", quantity: "1 cup" }
    ]
  },
  {
    id: 5,
    name: "Butter Chicken",
    description: "Tender chicken pieces in rich, creamy tomato-based curry with aromatic spices.",
    image: "https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg?auto=compress&cs=tinysrgb&w=300",
    mealType: "MAIN COURSE",
    type: "NON-VEG",
    price: 420,
    ingredients: [
      { name: "Chicken", quantity: "500g" },
      { name: "Butter", quantity: "3 tbsp" },
      { name: "Heavy Cream", quantity: "1/2 cup" },
      { name: "Tomato Puree", quantity: "1 cup" }
    ]
  },
  {
    id: 6,
    name: "Dal Makhani",
    description: "Creamy black lentils slow-cooked with butter, cream, and aromatic spices.",
    image: "https://images.pexels.com/photos/5560046/pexels-photo-5560046.jpeg?auto=compress&cs=tinysrgb&w=300",
    mealType: "MAIN COURSE",
    type: "VEG",
    price: 280,
    ingredients: [
      { name: "Black Lentils", quantity: "1 cup" },
      { name: "Kidney Beans", quantity: "1/4 cup" },
      { name: "Butter", quantity: "3 tbsp" },
      { name: "Heavy Cream", quantity: "1/4 cup" }
    ]
  },

  // SIDES
  {
    id: 7,
    name: "Garlic Naan",
    description: "Soft, fluffy bread topped with fresh garlic and herbs.",
    image: "https://images.pexels.com/photos/5560024/pexels-photo-5560024.jpeg?auto=compress&cs=tinysrgb&w=300",
    mealType: "SIDES",
    type: "VEG",
    price: 80,
    ingredients: [
      { name: "All Purpose Flour", quantity: "2 cups" },
      { name: "Yogurt", quantity: "1/4 cup" },
      { name: "Garlic", quantity: "4 cloves" },
      { name: "Fresh Coriander", quantity: "2 tbsp" }
    ]
  },
  {
    id: 8,
    name: "Jeera Rice",
    description: "Fragrant basmati rice tempered with cumin seeds and whole spices.",
    image: "https://images.pexels.com/photos/6210959/pexels-photo-6210959.jpeg?auto=compress&cs=tinysrgb&w=300",
    mealType: "SIDES",
    type: "VEG",
    price: 150,
    ingredients: [
      { name: "Basmati Rice", quantity: "1 cup" },
      { name: "Cumin Seeds", quantity: "1 tsp" },
      { name: "Bay Leaves", quantity: "2 pieces" },
      { name: "Green Cardamom", quantity: "2 pieces" }
    ]
  },

  // DESSERTS
  {
    id: 9,
    name: "Gulab Jamun",
    description: "Soft, spongy milk dumplings soaked in rose-flavored sugar syrup.",
    image: "https://images.pexels.com/photos/6210959/pexels-photo-6210959.jpeg?auto=compress&cs=tinysrgb&w=300",
    mealType: "DESSERT",
    type: "VEG",
    price: 120,
    ingredients: [
      { name: "Milk Powder", quantity: "1 cup" },
      { name: "All Purpose Flour", quantity: "2 tbsp" },
      { name: "Sugar", quantity: "1 cup" },
      { name: "Rose Water", quantity: "1 tsp" }
    ]
  },
  {
    id: 10,
    name: "Chocolate Lava Cake",
    description: "Decadent chocolate cake with a molten chocolate center, served warm.",
    image: "https://images.pexels.com/photos/1293495/pexels-photo-1293495.jpeg?auto=compress&cs=tinysrgb&w=300",
    mealType: "DESSERT",
    type: "VEG",
    price: 180,
    ingredients: [
      { name: "Dark Chocolate", quantity: "100g" },
      { name: "Butter", quantity: "50g" },
      { name: "Eggs", quantity: "2 large" },
      { name: "Sugar", quantity: "2 tbsp" }
    ]
  }
];