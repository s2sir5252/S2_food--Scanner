/* ============================================
   S2A FOOD SCANNER - FOOD DATA FILE
   Version: 1.0 | Easy to Manage Food Lists
   ============================================ */

// ============================================
// CAROUSEL LINE 1 - POPULAR FOODS (15+ Items)
// ============================================
const carouselDataLine1 = [
  {
    name: "Margherita Pizza",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=300",
    rating: 4.2,
    badge: "unhealthy",
    calories: 285,
    protein: 12,
    carbs: 36,
    fat: 10,
    description: "Classic Italian pizza with tomato sauce, mozzarella, and fresh basil.",
    benefits: ["Good source of calcium", "Contains lycopene from tomatoes"],
    warnings: ["High in sodium", "High in refined carbs"]
  },
  {
    name: "Greek Salad",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300",
    rating: 4.9,
    badge: "healthy",
    calories: 150,
    protein: 4,
    carbs: 20,
    fat: 7,
    description: "Fresh Mediterranean salad with cucumbers, tomatoes, olives, and feta cheese.",
    benefits: ["Rich in antioxidants", "Good for heart health", "Low calorie"],
    warnings: []
  },
  {
    name: "Grilled Chicken",
    image: "https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=300",
    rating: 4.7,
    badge: "healthy",
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    description: "Lean protein source, perfectly grilled with herbs and spices.",
    benefits: ["High protein", "Low fat", "Builds muscle", "Supports weight loss"],
    warnings: []
  },
  {
    name: "Fruit Smoothie",
    image: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=300",
    rating: 4.6,
    badge: "healthy",
    calories: 180,
    protein: 5,
    carbs: 35,
    fat: 2,
    description: "Refreshing blend of mixed fruits with yogurt and honey.",
    benefits: ["Rich in vitamins", "Good for digestion", "Natural energy boost"],
    warnings: ["Can be high in natural sugars"]
  },
  {
    name: "Cheese Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300",
    rating: 3.5,
    badge: "unhealthy",
    calories: 550,
    protein: 25,
    carbs: 45,
    fat: 30,
    description: "Classic American burger with beef patty, cheese, and fresh vegetables.",
    benefits: ["High in protein", "Good source of iron"],
    warnings: ["High in saturated fat", "High in calories", "High in sodium"]
  },
  {
    name: "Salmon Sushi",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=300",
    rating: 4.5,
    badge: "moderate",
    calories: 200,
    protein: 8,
    carbs: 38,
    fat: 2,
    description: "Fresh salmon on seasoned rice with wasabi and soy sauce.",
    benefits: ["Rich in omega-3", "High quality protein", "Good for brain health"],
    warnings: ["Contains raw fish", "High in sodium from soy sauce"]
  },
  {
    name: "Pasta Carbonara",
    image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=300",
    rating: 4.0,
    badge: "moderate",
    calories: 320,
    protein: 12,
    carbs: 50,
    fat: 8,
    description: "Italian pasta with creamy egg sauce, bacon, and parmesan cheese.",
    benefits: ["Good source of energy", "Contains protein"],
    warnings: ["High in carbs", "Contains processed meat"]
  },
  {
    name: "Chocolate Cake",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300",
    rating: 4.3,
    badge: "unhealthy",
    calories: 350,
    protein: 4,
    carbs: 45,
    fat: 18,
    description: "Rich and moist chocolate layer cake with chocolate frosting.",
    benefits: ["Mood booster", "Contains antioxidants from cocoa"],
    warnings: ["High in sugar", "High in fat", "High in calories"]
  },
  {
    name: "Avocado Toast",
    image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=300",
    rating: 4.6,
    badge: "healthy",
    calories: 220,
    protein: 6,
    carbs: 25,
    fat: 12,
    description: "Whole grain toast topped with mashed avocado and seasonings.",
    benefits: ["Healthy fats", "High in fiber", "Good for heart", "Rich in potassium"],
    warnings: []
  },
  {
    name: "Grilled Steak",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300",
    rating: 4.4,
    badge: "moderate",
    calories: 400,
    protein: 40,
    carbs: 0,
    fat: 25,
    description: "Premium cut beef steak, grilled to perfection.",
    benefits: ["Excellent protein source", "Rich in iron", "Good for muscle building"],
    warnings: ["High in saturated fat", "Limit consumption"]
  },
  {
    name: "Blueberry Pancakes",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=300",
    rating: 4.2,
    badge: "moderate",
    calories: 350,
    protein: 8,
    carbs: 55,
    fat: 12,
    description: "Fluffy pancakes loaded with fresh blueberries and maple syrup.",
    benefits: ["Good source of energy", "Contains antioxidants from blueberries"],
    warnings: ["High in sugar", "High in carbs"]
  },
  {
    name: "Ramen Bowl",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=300",
    rating: 4.3,
    badge: "moderate",
    calories: 450,
    protein: 15,
    carbs: 60,
    fat: 18,
    description: "Japanese noodle soup with rich broth, egg, and toppings.",
    benefits: ["Warming and filling", "Contains protein"],
    warnings: ["Very high in sodium", "High in carbs"]
  },
  {
    name: "Caesar Salad",
    image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=300",
    rating: 4.4,
    badge: "healthy",
    calories: 180,
    protein: 7,
    carbs: 12,
    fat: 14,
    description: "Crisp romaine lettuce with Caesar dressing, croutons, and parmesan.",
    benefits: ["Low calorie", "Good fiber content", "Contains vitamins A and K"],
    warnings: ["Dressing can be high in fat"]
  },
  {
    name: "Veggie Wrap",
    image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300",
    rating: 4.5,
    badge: "healthy",
    calories: 250,
    protein: 9,
    carbs: 35,
    fat: 8,
    description: "Whole wheat wrap filled with fresh vegetables and hummus.",
    benefits: ["High in fiber", "Plant-based protein", "Low fat"],
    warnings: []
  },
  {
    name: "French Fries",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300",
    rating: 3.8,
    badge: "unhealthy",
    calories: 365,
    protein: 4,
    carbs: 48,
    fat: 17,
    description: "Crispy golden potato fries, deep fried to perfection.",
    benefits: ["Good source of potassium"],
    warnings: ["High in trans fat", "High in sodium", "Highly processed"]
  },
  {
    name: "Mango Smoothie",
    image: "https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=300",
    rating: 4.7,
    badge: "healthy",
    calories: 150,
    protein: 3,
    carbs: 35,
    fat: 1,
    description: "Creamy tropical smoothie made with fresh mangoes and yogurt.",
    benefits: ["High in Vitamin C", "Good for immunity", "Natural sweetness"],
    warnings: []
  }
];

// ============================================
// CAROUSEL LINE 2 - MORE POPULAR FOODS (15+ Items)
// ============================================
const carouselDataLine2 = [
  {
    name: "Chicken Tacos",
    image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=300",
    rating: 4.1,
    badge: "moderate",
    calories: 280,
    protein: 15,
    carbs: 30,
    fat: 12,
    description: "Soft corn tortillas filled with seasoned chicken and fresh toppings.",
    benefits: ["Good protein source", "Contains fiber"],
    warnings: ["Can be high in sodium"]
  },
  {
    name: "Club Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=300",
    rating: 4.0,
    badge: "moderate",
    calories: 350,
    protein: 18,
    carbs: 40,
    fat: 14,
    description: "Triple-decker sandwich with turkey, bacon, lettuce, and tomato.",
    benefits: ["High in protein", "Contains vegetables"],
    warnings: ["High in sodium", "Contains processed meat"]
  },
  {
    name: "Glazed Donut",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300",
    rating: 3.8,
    badge: "unhealthy",
    calories: 300,
    protein: 4,
    carbs: 40,
    fat: 15,
    description: "Sweet fried dough covered with sugar glaze.",
    benefits: ["Quick energy boost"],
    warnings: ["Very high in sugar", "High in trans fat", "Empty calories"]
  },
  {
    name: "Berry Bowl",
    image: "https://images.unsplash.com/photo-1564093497595-593b96d80180?w=300",
    rating: 4.8,
    badge: "healthy",
    calories: 120,
    protein: 2,
    carbs: 30,
    fat: 0.5,
    description: "Fresh mixed berries with granola and honey drizzle.",
    benefits: ["High in antioxidants", "Low calorie", "Rich in vitamins", "Good for skin"],
    warnings: []
  },
  {
    name: "Vanilla Ice Cream",
    image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=300",
    rating: 4.3,
    badge: "unhealthy",
    calories: 250,
    protein: 4,
    carbs: 32,
    fat: 12,
    description: "Creamy vanilla ice cream made with real vanilla beans.",
    benefits: ["Good source of calcium"],
    warnings: ["High in sugar", "High in saturated fat"]
  },
  {
    name: "Butter Chicken",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300",
    rating: 4.6,
    badge: "moderate",
    calories: 380,
    protein: 28,
    carbs: 15,
    fat: 22,
    description: "Tender chicken in rich, creamy tomato-based curry sauce.",
    benefits: ["High in protein", "Contains turmeric and spices"],
    warnings: ["High in fat", "High in calories"]
  },
  {
    name: "Veggie Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300",
    rating: 4.1,
    badge: "moderate",
    calories: 260,
    protein: 10,
    carbs: 32,
    fat: 11,
    description: "Pizza topped with assorted fresh vegetables and cheese.",
    benefits: ["Contains vegetables", "Good calcium source"],
    warnings: ["High in sodium", "Refined carbs"]
  },
  {
    name: "Mango Lassi",
    image: "https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=300",
    rating: 4.4,
    badge: "moderate",
    calories: 180,
    protein: 5,
    carbs: 35,
    fat: 3,
    description: "Traditional Indian yogurt drink with fresh mango.",
    benefits: ["Good for digestion", "Probiotic benefits", "High in Vitamin C"],
    warnings: ["High in natural sugars"]
  },
  {
    name: "Grilled Fish",
    image: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=300",
    rating: 4.8,
    badge: "healthy",
    calories: 136,
    protein: 26,
    carbs: 0,
    fat: 3,
    description: "Fresh fish fillet grilled with lemon and herbs.",
    benefits: ["Excellent omega-3 source", "High protein", "Low fat", "Good for heart"],
    warnings: []
  },
  {
    name: "Mushroom Soup",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=300",
    rating: 4.3,
    badge: "healthy",
    calories: 120,
    protein: 4,
    carbs: 15,
    fat: 5,
    description: "Creamy soup made with fresh mushrooms and herbs.",
    benefits: ["Low calorie", "Good for immunity", "Contains B vitamins"],
    warnings: []
  },
  {
    name: "Fried Rice",
    image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=300",
    rating: 4.0,
    badge: "moderate",
    calories: 280,
    protein: 8,
    carbs: 45,
    fat: 8,
    description: "Stir-fried rice with vegetables, egg, and soy sauce.",
    benefits: ["Contains vegetables", "Good energy source"],
    warnings: ["High in sodium", "High in carbs"]
  },
  {
    name: "Hot Dog",
    image: "https://images.unsplash.com/photo-1612392062631-94e5e5ce8e8d?w=300",
    rating: 3.6,
    badge: "unhealthy",
    calories: 290,
    protein: 11,
    carbs: 24,
    fat: 17,
    description: "Grilled sausage in a soft bun with condiments.",
    benefits: ["Quick meal option"],
    warnings: ["Highly processed", "High in sodium", "Contains nitrates"]
  },
  {
    name: "Quinoa Bowl",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=300",
    rating: 4.7,
    badge: "healthy",
    calories: 200,
    protein: 8,
    carbs: 30,
    fat: 6,
    description: "Nutritious quinoa with roasted vegetables and tahini.",
    benefits: ["Complete protein", "High in fiber", "Gluten-free", "Rich in minerals"],
    warnings: []
  },
  {
    name: "Spring Rolls",
    image: "https://images.unsplash.com/photo-1548507200-cf5d0afe17e0?w=300",
    rating: 4.2,
    badge: "moderate",
    calories: 180,
    protein: 5,
    carbs: 28,
    fat: 6,
    description: "Crispy rolls filled with vegetables and served with sweet chili sauce.",
    benefits: ["Contains vegetables", "Light snack option"],
    warnings: ["Deep fried", "High in sodium"]
  },
  {
    name: "Chicken Wings",
    image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=300",
    rating: 4.1,
    badge: "unhealthy",
    calories: 320,
    protein: 22,
    carbs: 8,
    fat: 22,
    description: "Crispy fried chicken wings with spicy buffalo sauce.",
    benefits: ["High in protein"],
    warnings: ["Deep fried", "High in fat", "High in sodium"]
  },
  {
    name: "Green Smoothie",
    image: "https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=300",
    rating: 4.8,
    badge: "healthy",
    calories: 120,
    protein: 4,
    carbs: 25,
    fat: 1,
    description: "Healthy blend of spinach, banana, and almond milk.",
    benefits: ["Rich in iron", "High in vitamins", "Detoxifying", "Low calorie"],
    warnings: []
  }
];

// ============================================
// FOODS CATEGORY (18+ Items)
// ============================================
const foodsData = [
  {
    name: "Steamed Rice",
    image: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=300",
    rating: 4.2,
    badge: "healthy",
    calories: 130,
    protein: 2.7,
    carbs: 28,
    fat: 0.3,
    description: "Plain steamed white rice, a staple food in many cultures.",
    benefits: ["Easy to digest", "Good energy source", "Gluten-free"],
    warnings: ["High glycemic index"]
  },
  {
    name: "Whole Wheat Roti",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=300",
    rating: 4.5,
    badge: "healthy",
    calories: 71,
    protein: 2.7,
    carbs: 15,
    fat: 0.4,
    description: "Traditional Indian flatbread made from whole wheat flour.",
    benefits: ["High in fiber", "Complex carbs", "Good for digestion"],
    warnings: []
  },
  {
    name: "Dal Tadka",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300",
    rating: 4.6,
    badge: "healthy",
    calories: 150,
    protein: 9,
    carbs: 20,
    fat: 4,
    description: "Yellow lentils tempered with spices and herbs.",
    benefits: ["High protein", "Rich in fiber", "Good for heart"],
    warnings: []
  },
  {
    name: "Paneer Tikka",
    image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=300",
    rating: 4.4,
    badge: "healthy",
    calories: 265,
    protein: 18,
    carbs: 8,
    fat: 18,
    description: "Grilled cottage cheese marinated in yogurt and spices.",
    benefits: ["High protein", "Good calcium source", "Vegetarian protein"],
    warnings: ["Moderate fat content"]
  },
  {
    name: "Chicken Curry",
    image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=300",
    rating: 4.5,
    badge: "moderate",
    calories: 243,
    protein: 25,
    carbs: 12,
    fat: 12,
    description: "Tender chicken cooked in aromatic curry sauce.",
    benefits: ["High protein", "Contains turmeric", "Rich in spices"],
    warnings: ["Can be high in fat"]
  },
  {
    name: "Vegetable Biryani",
    image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=300",
    rating: 4.3,
    badge: "moderate",
    calories: 250,
    protein: 6,
    carbs: 45,
    fat: 5,
    description: "Fragrant rice dish with mixed vegetables and aromatic spices.",
    benefits: ["Contains vegetables", "Aromatic spices aid digestion"],
    warnings: ["High in carbs"]
  },
  {
    name: "Masala Dosa",
    image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=300",
    rating: 4.4,
    badge: "moderate",
    calories: 206,
    protein: 6,
    carbs: 30,
    fat: 7,
    description: "Crispy rice crepe filled with spiced potato filling.",
    benefits: ["Fermented food", "Good for gut health"],
    warnings: ["Can be oily"]
  },
  {
    name: "Idli Sambar",
    image: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=300",
    rating: 4.6,
    badge: "healthy",
    calories: 156,
    protein: 5,
    carbs: 28,
    fat: 2,
    description: "Steamed rice cakes served with lentil soup.",
    benefits: ["Fermented", "Easy to digest", "Low fat", "Probiotic benefits"],
    warnings: []
  },
  {
    name: "Chole Bhature",
    image: "https://images.unsplash.com/photo-1626132647523-66d19bf1c020?w=300",
    rating: 3.8,
    badge: "unhealthy",
    calories: 450,
    protein: 12,
    carbs: 55,
    fat: 20,
    description: "Spiced chickpea curry with deep-fried bread.",
    benefits: ["High protein from chickpeas"],
    warnings: ["Deep fried", "High in calories", "High in fat"]
  },
  {
    name: "Palak Paneer",
    image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=300",
    rating: 4.5,
    badge: "healthy",
    calories: 180,
    protein: 12,
    carbs: 8,
    fat: 12,
    description: "Cottage cheese in creamy spinach gravy.",
    benefits: ["Rich in iron", "High protein", "Good for eyes"],
    warnings: []
  },
  {
    name: "Rajma Chawal",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=300",
    rating: 4.4,
    badge: "healthy",
    calories: 220,
    protein: 10,
    carbs: 38,
    fat: 3,
    description: "Red kidney bean curry served with steamed rice.",
    benefits: ["High protein", "Rich in fiber", "Complete meal"],
    warnings: []
  },
  {
    name: "Aloo Paratha",
    image: "https://images.unsplash.com/photo-1589647363585-f4a7d3877b10?w=300",
    rating: 4.0,
    badge: "moderate",
    calories: 260,
    protein: 6,
    carbs: 36,
    fat: 10,
    description: "Whole wheat flatbread stuffed with spiced potatoes.",
    benefits: ["Good energy source", "Filling meal"],
    warnings: ["Can be high in fat if fried in butter"]
  },
  {
    name: "Pav Bhaji",
    image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=300",
    rating: 4.2,
    badge: "moderate",
    calories: 320,
    protein: 8,
    carbs: 45,
    fat: 12,
    description: "Mixed vegetable curry served with buttered bread rolls.",
    benefits: ["Contains multiple vegetables"],
    warnings: ["High in butter", "Refined carbs"]
  },
  {
    name: "Khichdi",
    image: "https://images.unsplash.com/photo-1645177628172-a94c1f96e6db?w=300",
    rating: 4.7,
    badge: "healthy",
    calories: 180,
    protein: 8,
    carbs: 32,
    fat: 2,
    description: "Comfort food made with rice and lentils.",
    benefits: ["Easy to digest", "Complete protein", "Good for sick days"],
    warnings: []
  },
  {
    name: "Upma",
    image: "https://images.unsplash.com/photo-1630383249896-424e482df921?w=300",
    rating: 4.3,
    badge: "healthy",
    calories: 165,
    protein: 5,
    carbs: 28,
    fat: 4,
    description: "Savory semolina porridge with vegetables and nuts.",
    benefits: ["Good breakfast option", "Contains vegetables"],
    warnings: []
  },
  {
    name: "Poha",
    image: "https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?w=300",
    rating: 4.4,
    badge: "healthy",
    calories: 158,
    protein: 4,
    carbs: 30,
    fat: 3,
    description: "Flattened rice cooked with onions, peanuts, and spices.",
    benefits: ["Light breakfast", "Rich in iron", "Easy to digest"],
    warnings: []
  },
  {
    name: "Samosa",
    image: "https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=300",
    rating: 3.9,
    badge: "unhealthy",
    calories: 260,
    protein: 4,
    carbs: 32,
    fat: 13,
    description: "Deep-fried pastry filled with spiced potatoes and peas.",
    benefits: ["Tasty snack"],
    warnings: ["Deep fried", "High in fat", "High in carbs"]
  },
  {
    name: "Uttapam",
    image: "https://images.unsplash.com/photo-1567337710282-00832b415979?w=300",
    rating: 4.5,
    badge: "healthy",
    calories: 170,
    protein: 6,
    carbs: 28,
    fat: 4,
    description: "Thick rice and lentil pancake topped with vegetables.",
    benefits: ["Fermented food", "Contains vegetables", "Probiotic"],
    warnings: []
  }
];

// ============================================
// FRUITS CATEGORY (18+ Items)
// ============================================
const fruitsData = [
  {
    name: "Red Apple",
    image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300",
    rating: 4.7,
    badge: "healthy",
    calories: 95,
    protein: 0.5,
    carbs: 25,
    fat: 0.3,
    description: "Crisp and sweet red apple, nature's perfect snack.",
    benefits: ["High in fiber", "Rich in antioxidants", "Good for heart", "Aids digestion"],
    warnings: []
  },
  {
    name: "Banana",
    image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300",
    rating: 4.6,
    badge: "healthy",
    calories: 105,
    protein: 1.3,
    carbs: 27,
    fat: 0.4,
    description: "Energy-rich tropical fruit, perfect pre-workout snack.",
    benefits: ["High in potassium", "Quick energy", "Good for muscles", "Aids recovery"],
    warnings: []
  },
  {
    name: "Orange",
    image: "https://images.unsplash.com/photo-1547514701-42dce2e20d85?w=300",
    rating: 4.5,
    badge: "healthy",
    calories: 62,
    protein: 1.2,
    carbs: 15,
    fat: 0.2,
    description: "Juicy citrus fruit packed with Vitamin C.",
    benefits: ["Immune booster", "High in Vitamin C", "Good for skin", "Hydrating"],
    warnings: []
  },
  {
    name: "Mango",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=300",
    rating: 4.8,
    badge: "healthy",
    calories: 99,
    protein: 1.4,
    carbs: 25,
    fat: 0.6,
    description: "The king of fruits - sweet, juicy, and delicious.",
    benefits: ["Rich in Vitamin A", "Boosts immunity", "Good for eyes", "Aids digestion"],
    warnings: ["High in natural sugars"]
  },
  {
    name: "Grapes",
    image: "https://images.unsplash.com/photo-1537640538966-79f369143f8f?w=300",
    rating: 4.4,
    badge: "healthy",
    calories: 104,
    protein: 1.1,
    carbs: 27,
    fat: 0.2,
    description: "Sweet and juicy grapes, perfect for snacking.",
    benefits: ["Antioxidant rich", "Good for heart", "Contains resveratrol"],
    warnings: []
  },
  {
    name: "Watermelon",
    image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=300",
    rating: 4.5,
    badge: "healthy",
    calories: 46,
    protein: 0.9,
    carbs: 12,
    fat: 0.2,
    description: "Refreshing summer fruit with high water content.",
    benefits: ["Very hydrating", "Low calorie", "Rich in lycopene", "Cooling effect"],
    warnings: []
  },
  {
    name: "Papaya",
    image: "https://images.unsplash.com/photo-1517282009859-f000ec3b26fe?w=300",
    rating: 4.6,
    badge: "healthy",
    calories: 62,
    protein: 0.7,
    carbs: 16,
    fat: 0.4,
    description: "Tropical fruit with digestive enzymes.",
    benefits: ["Aids digestion", "Rich in papain enzyme", "Good for skin", "Anti-inflammatory"],
    warnings: []
  },
  {
    name: "Pineapple",
    image: "https://images.unsplash.com/photo-1550258987-190a2d41a8ba?w=300",
    rating: 4.4,
    badge: "healthy",
    calories: 82,
    protein: 0.9,
    carbs: 22,
    fat: 0.2,
    description: "Sweet and tangy tropical fruit.",
    benefits: ["Contains bromelain", "Aids digestion", "Anti-inflammatory", "Rich in Vitamin C"],
    warnings: []
  },
  {
    name: "Pomegranate",
    image: "https://images.unsplash.com/photo-1541344999736-83eca272f6fc?w=300",
    rating: 4.9,
    badge: "healthy",
    calories: 83,
    protein: 1.7,
    carbs: 19,
    fat: 1.2,
    description: "Ruby-red seeds packed with antioxidants.",
    benefits: ["Powerful antioxidant", "Good for heart", "Anti-aging", "Improves blood flow"],
    warnings: []
  },
  {
    name: "Guava",
    image: "https://images.unsplash.com/photo-1536511132770-e5058c7e8c46?w=300",
    rating: 4.7,
    badge: "healthy",
    calories: 68,
    protein: 2.6,
    carbs: 14,
    fat: 1,
    description: "Tropical fruit extremely high in Vitamin C.",
    benefits: ["Highest Vitamin C content", "Good for immunity", "Rich in fiber"],
    warnings: []
  },
  {
    name: "Kiwi",
    image: "https://images.unsplash.com/photo-1585059895524-72359e06133a?w=300",
    rating: 4.6,
    badge: "healthy",
    calories: 61,
    protein: 1.1,
    carbs: 15,
    fat: 0.5,
    description: "Small fuzzy fruit with bright green flesh.",
    benefits: ["High in Vitamin C", "Good for digestion", "Rich in enzymes"],
    warnings: []
  },
  {
    name: "Strawberry",
    image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=300",
    rating: 4.8,
    badge: "healthy",
    calories: 49,
    protein: 1,
    carbs: 12,
    fat: 0.5,
    description: "Sweet red berries loved worldwide.",
    benefits: ["Rich in antioxidants", "Low calorie", "High in Vitamin C", "Good for skin"],
    warnings: []
  },
  {
    name: "Blueberry",
    image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=300",
    rating: 4.9,
    badge: "healthy",
    calories: 84,
    protein: 1.1,
    carbs: 21,
    fat: 0.5,
    description: "Superfood berries with powerful antioxidants.",
    benefits: ["Brain health", "Highest antioxidants", "Good for memory", "Anti-aging"],
    warnings: []
  },
  {
    name: "Avocado",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=300",
    rating: 4.7,
    badge: "healthy",
    calories: 160,
    protein: 2,
    carbs: 9,
    fat: 15,
    description: "Creamy fruit rich in healthy monounsaturated fats.",
    benefits: ["Healthy fats", "Good for heart", "Rich in potassium", "Good for skin"],
    warnings: []
  },
  {
    name: "Dragon Fruit",
    image: "https://images.unsplash.com/photo-1527325678964-54921661f888?w=300",
    rating: 4.5,
    badge: "healthy",
    calories: 60,
    protein: 1.2,
    carbs: 13,
    fat: 0,
    description: "Exotic fruit with striking pink skin and white flesh.",
    benefits: ["Low calorie", "Rich in fiber", "Contains prebiotics", "Unique taste"],
    warnings: []
  },
  {
    name: "Litchi",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300",
    rating: 4.5,
    badge: "healthy",
    calories: 66,
    protein: 0.8,
    carbs: 17,
    fat: 0.4,
    description: "Sweet and fragrant tropical fruit.",
    benefits: ["Rich in Vitamin C", "Good for skin", "Hydrating"],
    warnings: []
  },
  {
    name: "Peach",
    image: "https://images.unsplash.com/photo-1595124277809-22c17f5aea5d?w=300",
    rating: 4.4,
    badge: "healthy",
    calories: 59,
    protein: 1.4,
    carbs: 14,
    fat: 0.4,
    description: "Soft and juicy stone fruit with fuzzy skin.",
    benefits: ["Good for skin", "Rich in vitamins", "Aids digestion"],
    warnings: []
  },
  {
    name: "Cherry",
    image: "https://images.unsplash.com/photo-1528821128474-27f963b062bf?w=300",
    rating: 4.6,
    badge: "healthy",
    calories: 97,
    protein: 1.6,
    carbs: 25,
    fat: 0.3,
    description: "Sweet and tart small red fruits.",
    benefits: ["Anti-inflammatory", "Aids sleep", "Rich in antioxidants"],
    warnings: []
  }
];

// ============================================
// HYGIENE/HEALTHY FOODS CATEGORY (18+ Items)
// ============================================
const hygieneData = [
  {
    name: "Fresh Spinach",
    image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300",
    rating: 4.9,
    badge: "healthy",
    calories: 23,
    protein: 2.9,
    carbs: 3.6,
    fat: 0.4,
    description: "Dark leafy green vegetable packed with iron.",
    benefits: ["Very high in iron", "Rich in vitamins", "Good for eyes", "Low calorie"],
    warnings: []
  },
  {
    name: "Broccoli",
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=300",
    rating: 4.8,
    badge: "healthy",
    calories: 55,
    protein: 3.7,
    carbs: 11,
    fat: 0.6,
    description: "Nutrient-dense green vegetable.",
    benefits: ["Cancer-fighting compounds", "High in fiber", "Rich in Vitamin C"],
    warnings: []
  },
  {
    name: "Carrot",
    image: "https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=300",
    rating: 4.7,
    badge: "healthy",
    calories: 41,
    protein: 0.9,
    carbs: 10,
    fat: 0.2,
    description: "Crunchy orange root vegetable.",
    benefits: ["Excellent for eyes", "High in beta-carotene", "Good for skin"],
    warnings: []
  },
  {
    name: "Cucumber",
    image: "https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?w=300",
    rating: 4.6,
    badge: "healthy",
    calories: 16,
    protein: 0.7,
    carbs: 4,
    fat: 0.1,
    description: "Refreshing and hydrating vegetable.",
    benefits: ["96% water content", "Very low calorie", "Cooling effect", "Good for skin"],
    warnings: []
  },
  {
    name: "Tomato",
    image: "https://images.unsplash.com/photo-1546470427-e26264be0b11?w=300",
    rating: 4.5,
    badge: "healthy",
    calories: 22,
    protein: 1.1,
    carbs: 4.8,
    fat: 0.2,
    description: "Versatile fruit/vegetable rich in lycopene.",
    benefits: ["Rich in lycopene", "Good for heart", "Anti-cancer properties"],
    warnings: []
  },
  {
    name: "Sweet Potato",
    image: "https://images.unsplash.com/photo-1596097635121-14b63a59277e?w=300",
    rating: 4.7,
    badge: "healthy",
    calories: 103,
    protein: 2.3,
    carbs: 24,
    fat: 0.1,
    description: "Nutritious root vegetable with sweet taste.",
    benefits: ["Complex carbs", "High in fiber", "Rich in Vitamin A", "Good for diabetics"],
    warnings: []
  },
  {
    name: "Green Beans",
    image: "https://images.unsplash.com/photo-1567375698348-5d9d5ae99de0?w=300",
    rating: 4.5,
    badge: "healthy",
    calories: 31,
    protein: 1.8,
    carbs: 7,
    fat: 0.1,
    description: "Crisp green vegetables also called string beans.",
    benefits: ["Low calorie", "High in fiber", "Rich in vitamins"],
    warnings: []
  },
  {
    name: "Cauliflower",
    image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=300",
    rating: 4.6,
    badge: "healthy",
    calories: 27,
    protein: 2.1,
    carbs: 5,
    fat: 0.3,
    description: "White cruciferous vegetable, low-carb rice alternative.",
    benefits: ["Low carb", "High in fiber", "Versatile substitute", "Cancer-fighting"],
    warnings: []
  },
  {
    name: "Mixed Sprouts",
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300",
    rating: 4.8,
    badge: "healthy",
    calories: 31,
    protein: 4,
    carbs: 4,
    fat: 0.2,
    description: "Germinated seeds packed with enzymes and nutrients.",
    benefits: ["Live enzymes", "High protein", "Easy to digest", "Nutrient dense"],
    warnings: []
  },
  {
    name: "Almonds",
    image: "https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=300",
    rating: 4.9,
    badge: "healthy",
    calories: 164,
    protein: 6,
    carbs: 6,
    fat: 14,
    description: "Nutritious tree nuts with healthy fats.",
    benefits: ["Healthy fats", "High in Vitamin E", "Good for brain", "Heart healthy"],
    warnings: ["High in calories - watch portions"]
  },
  {
    name: "Walnuts",
    image: "https://images.unsplash.com/photo-1563412885-139e4045ec63?w=300",
    rating: 4.8,
    badge: "healthy",
    calories: 185,
    protein: 4.3,
    carbs: 4,
    fat: 18,
    description: "Brain-shaped nuts good for brain health.",
    benefits: ["Rich in omega-3", "Good for brain", "Anti-inflammatory"],
    warnings: ["High in calories"]
  },
  {
    name: "Chia Seeds",
    image: "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=300",
    rating: 4.9,
    badge: "healthy",
    calories: 138,
    protein: 4.7,
    carbs: 12,
    fat: 8.7,
    description: "Tiny superfood seeds packed with omega-3.",
    benefits: ["High in omega-3", "Excellent fiber", "Keeps you full", "Versatile"],
    warnings: []
  },
  {
    name: "Quinoa",
    image: "https://images.unsplash.com/photo-1586201375761-83865001e8ac?w=300",
    rating: 4.8,
    badge: "healthy",
    calories: 120,
    protein: 4.4,
    carbs: 21,
    fat: 1.9,
    description: "Ancient grain that's a complete protein source.",
    benefits: ["Complete protein", "Gluten-free", "High in fiber", "All amino acids"],
    warnings: []
  },
  {
    name: "Brown Rice",
    image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=300",
    rating: 4.6,
    badge: "healthy",
    calories: 112,
    protein: 2.6,
    carbs: 24,
    fat: 0.9,
    description: "Whole grain rice with bran layer intact.",
    benefits: ["High in fiber", "Complex carbs", "Better than white rice"],
    warnings: []
  },
  {
    name: "Greek Yogurt",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300",
    rating: 4.7,
    badge: "healthy",
    calories: 100,
    protein: 17,
    carbs: 6,
    fat: 0.7,
    description: "Thick strained yogurt high in protein.",
    benefits: ["High protein", "Probiotics", "Good for gut", "Low fat"],
    warnings: []
  },
  {
    name: "Green Tea",
    image: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=300",
    rating: 4.8,
    badge: "healthy",
    calories: 2,
    protein: 0,
    carbs: 0,
    fat: 0,
    description: "Antioxidant-rich tea with many health benefits.",
    benefits: ["Burns fat", "Rich in antioxidants", "Boosts metabolism", "Calming"],
    warnings: ["Contains caffeine"]
  },
  {
    name: "Oatmeal",
    image: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=300",
    rating: 4.7,
    badge: "healthy",
    calories: 158,
    protein: 6,
    carbs: 27,
    fat: 3,
    description: "Whole grain breakfast that keeps you full.",
    benefits: ["High in fiber", "Lowers cholesterol", "Sustained energy", "Heart healthy"],
    warnings: []
  },
  {
    name: "Flax Seeds",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=300",
    rating: 4.7,
    badge: "healthy",
    calories: 150,
    protein: 5.1,
    carbs: 8,
    fat: 12,
    description: "Tiny seeds rich in omega-3 and lignans.",
    benefits: ["High in omega-3", "Rich in fiber", "Good for hormones"],
    warnings: ["Must grind for absorption"]
  }
];

// ============================================
// EXPORT ALL DATA
// ============================================
// Make data available globally
window.foodDatabase = {
  carousel1: carouselDataLine1,
  carousel2: carouselDataLine2,
  foods: foodsData,
  fruits: fruitsData,
  hygiene: hygieneData,
  
  // Helper function to get all foods
  getAllFoods: function() {
    return [...this.carousel1, ...this.carousel2, ...this.foods, ...this.fruits, ...this.hygiene];
  },
  
  // Helper function to find food by name
  findFood: function(name) {
    return this.getAllFoods().find(food => food.name.toLowerCase() === name.toLowerCase());
  },
  
  // Helper function to add new food to a category
  addFood: function(category, foodItem) {
    if (this[category]) {
      this[category].push(foodItem);
      console.log(`✅ Added ${foodItem.name} to ${category}`);
      return true;
    }
    console.log(`❌ Category ${category} not found`);
    return false;
  }
};

console.log('🍕 Food Database Loaded Successfully!');
console.log(`📊 Total Items: ${window.foodDatabase.getAllFoods().length}`);
console.log(`🍔 Carousel 1: ${carouselDataLine1.length} items`);
console.log(`🍕 Carousel 2: ${carouselDataLine2.length} items`);
console.log(`🍛 Foods: ${foodsData.length} items`);
console.log(`🍎 Fruits: ${fruitsData.length} items`);
console.log(`🥗 Hygiene: ${hygieneData.length} items`);