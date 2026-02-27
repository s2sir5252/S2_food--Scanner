// ============================================
// S2A FOOD SCANNER - FOOD LIST DATABASE
// All Food Items with Nutrition Data
// ============================================

const foodList = {
  
  // ============ BREAKFAST ITEMS ============
  breakfast: [
    {
      id: 'b1',
      name: 'Oatmeal',
      calories: 150,
      protein: 5,
      carbs: 27,
      fat: 3,
      fiber: 4,
      badge: 'healthy',
      icon: '🥣',
      benefits: ['Heart healthy', 'Good fiber', 'Sustained energy'],
      time: 'breakfast'
    },
    {
      id: 'b2',
      name: 'Boiled Eggs (2)',
      calories: 140,
      protein: 12,
      carbs: 1,
      fat: 10,
      fiber: 0,
      badge: 'healthy',
      icon: '🥚',
      benefits: ['High protein', 'Brain health', 'Muscle building'],
      time: 'breakfast'
    },
    {
      id: 'b3',
      name: 'Paratha with Butter',
      calories: 300,
      protein: 6,
      carbs: 40,
      fat: 14,
      fiber: 2,
      badge: 'moderate',
      icon: '🫓',
      benefits: ['Energy boost', 'Filling meal'],
      time: 'breakfast'
    },
    {
      id: 'b4',
      name: 'Poha',
      calories: 180,
      protein: 4,
      carbs: 35,
      fat: 4,
      fiber: 2,
      badge: 'healthy',
      icon: '🍚',
      benefits: ['Light meal', 'Easy to digest', 'Iron rich'],
      time: 'breakfast'
    },
    {
      id: 'b5',
      name: 'Idli (3 pcs)',
      calories: 120,
      protein: 4,
      carbs: 24,
      fat: 1,
      fiber: 1,
      badge: 'healthy',
      icon: '⚪',
      benefits: ['Low fat', 'Fermented food', 'Easy digest'],
      time: 'breakfast'
    },
    {
      id: 'b6',
      name: 'Dosa with Chutney',
      calories: 200,
      protein: 5,
      carbs: 30,
      fat: 7,
      fiber: 2,
      badge: 'healthy',
      icon: '🥞',
      benefits: ['Probiotic', 'Good carbs', 'Tasty'],
      time: 'breakfast'
    },
    {
      id: 'b7',
      name: 'Upma',
      calories: 200,
      protein: 5,
      carbs: 32,
      fat: 6,
      fiber: 3,
      badge: 'healthy',
      icon: '🥘',
      benefits: ['Filling', 'Vegetable rich', 'Good fiber'],
      time: 'breakfast'
    },
    {
      id: 'b8',
      name: 'Bread Toast with Jam',
      calories: 180,
      protein: 4,
      carbs: 35,
      fat: 3,
      fiber: 1,
      badge: 'moderate',
      icon: '🍞',
      benefits: ['Quick energy', 'Easy to make'],
      time: 'breakfast'
    },
    {
      id: 'b9',
      name: 'Cornflakes with Milk',
      calories: 220,
      protein: 7,
      carbs: 40,
      fat: 4,
      fiber: 1,
      badge: 'moderate',
      icon: '🥣',
      benefits: ['Calcium rich', 'Quick meal'],
      time: 'breakfast'
    },
    {
      id: 'b10',
      name: 'Aloo Paratha',
      calories: 320,
      protein: 7,
      carbs: 45,
      fat: 13,
      fiber: 3,
      badge: 'moderate',
      icon: '🫓',
      benefits: ['Energy dense', 'Filling', 'Tasty'],
      time: 'breakfast'
    },
    {
      id: 'b11',
      name: 'Sprouts Salad',
      calories: 100,
      protein: 8,
      carbs: 15,
      fat: 1,
      fiber: 5,
      badge: 'healthy',
      icon: '🥗',
      benefits: ['High protein', 'Fiber rich', 'Low calorie'],
      time: 'breakfast'
    },
    {
      id: 'b12',
      name: 'Banana Shake',
      calories: 250,
      protein: 8,
      carbs: 45,
      fat: 5,
      fiber: 3,
      badge: 'healthy',
      icon: '🍌',
      benefits: ['Energy boost', 'Potassium rich', 'Muscle recovery'],
      time: 'breakfast'
    }
  ],
  
  // ============ LUNCH ITEMS ============
  lunch: [
    {
      id: 'l1',
      name: 'Dal Rice',
      calories: 350,
      protein: 12,
      carbs: 60,
      fat: 6,
      fiber: 5,
      badge: 'healthy',
      icon: '🍛',
      benefits: ['Complete protein', 'Balanced meal', 'Traditional'],
      time: 'lunch'
    },
    {
      id: 'l2',
      name: 'Chicken Curry with Rice',
      calories: 550,
      protein: 35,
      carbs: 55,
      fat: 18,
      fiber: 2,
      badge: 'moderate',
      icon: '🍗',
      benefits: ['High protein', 'Muscle building', 'Satisfying'],
      time: 'lunch'
    },
    {
      id: 'l3',
      name: 'Rajma Chawal',
      calories: 400,
      protein: 15,
      carbs: 65,
      fat: 8,
      fiber: 8,
      badge: 'healthy',
      icon: '🫘',
      benefits: ['Plant protein', 'Fiber rich', 'Iron source'],
      time: 'lunch'
    },
    {
      id: 'l4',
      name: 'Chole Bhature',
      calories: 650,
      protein: 14,
      carbs: 80,
      fat: 30,
      fiber: 6,
      badge: 'unhealthy',
      icon: '🫓',
      benefits: ['Tasty treat', 'Energy dense'],
      time: 'lunch'
    },
    {
      id: 'l5',
      name: 'Vegetable Biryani',
      calories: 400,
      protein: 10,
      carbs: 65,
      fat: 12,
      fiber: 4,
      badge: 'moderate',
      icon: '🍚',
      benefits: ['Aromatic', 'Vegetable rich', 'Flavorful'],
      time: 'lunch'
    },
    {
      id: 'l6',
      name: 'Chicken Biryani',
      calories: 550,
      protein: 28,
      carbs: 60,
      fat: 20,
      fiber: 2,
      badge: 'moderate',
      icon: '🍗',
      benefits: ['Protein rich', 'Satisfying', 'Complete meal'],
      time: 'lunch'
    },
    {
      id: 'l7',
      name: 'Roti with Sabzi',
      calories: 280,
      protein: 8,
      carbs: 45,
      fat: 8,
      fiber: 6,
      badge: 'healthy',
      icon: '🫓',
      benefits: ['Balanced', 'Fiber rich', 'Low fat'],
      time: 'lunch'
    },
    {
      id: 'l8',
      name: 'Fish Curry with Rice',
      calories: 480,
      protein: 30,
      carbs: 55,
      fat: 15,
      fiber: 2,
      badge: 'healthy',
      icon: '🐟',
      benefits: ['Omega-3', 'Brain health', 'Heart healthy'],
      time: 'lunch'
    },
    {
      id: 'l9',
      name: 'Paneer Butter Masala',
      calories: 450,
      protein: 18,
      carbs: 20,
      fat: 35,
      fiber: 2,
      badge: 'moderate',
      icon: '🧀',
      benefits: ['Calcium rich', 'Protein source', 'Vegetarian'],
      time: 'lunch'
    },
    {
      id: 'l10',
      name: 'Mixed Veg Thali',
      calories: 500,
      protein: 15,
      carbs: 70,
      fat: 15,
      fiber: 10,
      badge: 'healthy',
      icon: '🍽️',
      benefits: ['Complete nutrition', 'Variety', 'Balanced'],
      time: 'lunch'
    },
    {
      id: 'l11',
      name: 'Egg Curry with Rice',
      calories: 420,
      protein: 20,
      carbs: 55,
      fat: 14,
      fiber: 3,
      badge: 'healthy',
      icon: '🥚',
      benefits: ['Affordable protein', 'Filling', 'Nutritious'],
      time: 'lunch'
    },
    {
      id: 'l12',
      name: 'Kadhi Chawal',
      calories: 380,
      protein: 10,
      carbs: 60,
      fat: 12,
      fiber: 3,
      badge: 'healthy',
      icon: '🥘',
      benefits: ['Probiotic', 'Digestive aid', 'Light'],
      time: 'lunch'
    }
  ],
  
  // ============ DINNER ITEMS ============
  dinner: [
    {
      id: 'd1',
      name: 'Grilled Chicken Salad',
      calories: 300,
      protein: 35,
      carbs: 10,
      fat: 14,
      fiber: 4,
      badge: 'healthy',
      icon: '🥗',
      benefits: ['High protein', 'Low carb', 'Weight loss friendly'],
      time: 'dinner'
    },
    {
      id: 'd2',
      name: 'Dal Tadka with Roti',
      calories: 320,
      protein: 14,
      carbs: 50,
      fat: 8,
      fiber: 6,
      badge: 'healthy',
      icon: '🍛',
      benefits: ['Light dinner', 'Protein rich', 'Easy digest'],
      time: 'dinner'
    },
    {
      id: 'd3',
      name: 'Soup with Bread',
      calories: 200,
      protein: 8,
      carbs: 30,
      fat: 5,
      fiber: 4,
      badge: 'healthy',
      icon: '🍲',
      benefits: ['Light meal', 'Hydrating', 'Low calorie'],
      time: 'dinner'
    },
    {
      id: 'd4',
      name: 'Khichdi',
      calories: 250,
      protein: 10,
      carbs: 45,
      fat: 4,
      fiber: 4,
      badge: 'healthy',
      icon: '🍚',
      benefits: ['Comfort food', 'Easy digest', 'Complete nutrition'],
      time: 'dinner'
    },
    {
      id: 'd5',
      name: 'Palak Paneer with Roti',
      calories: 380,
      protein: 18,
      carbs: 35,
      fat: 20,
      fiber: 5,
      badge: 'healthy',
      icon: '🥬',
      benefits: ['Iron rich', 'Calcium source', 'Nutritious'],
      time: 'dinner'
    },
    {
      id: 'd6',
      name: 'Tandoori Chicken',
      calories: 280,
      protein: 32,
      carbs: 5,
      fat: 14,
      fiber: 1,
      badge: 'healthy',
      icon: '🍗',
      benefits: ['High protein', 'Low carb', 'Grilled'],
      time: 'dinner'
    },
    {
      id: 'd7',
      name: 'Vegetable Soup',
      calories: 120,
      protein: 4,
      carbs: 20,
      fat: 3,
      fiber: 5,
      badge: 'healthy',
      icon: '🥣',
      benefits: ['Low calorie', 'Vitamin rich', 'Hydrating'],
      time: 'dinner'
    },
    {
      id: 'd8',
      name: 'Butter Naan with Dal',
      calories: 450,
      protein: 14,
      carbs: 60,
      fat: 18,
      fiber: 5,
      badge: 'moderate',
      icon: '🫓',
      benefits: ['Filling', 'Tasty', 'Satisfying'],
      time: 'dinner'
    },
    {
      id: 'd9',
      name: 'Grilled Fish',
      calories: 220,
      protein: 28,
      carbs: 2,
      fat: 10,
      fiber: 0,
      badge: 'healthy',
      icon: '🐟',
      benefits: ['Omega-3', 'Lean protein', 'Heart healthy'],
      time: 'dinner'
    },
    {
      id: 'd10',
      name: 'Egg Bhurji with Roti',
      calories: 350,
      protein: 18,
      carbs: 35,
      fat: 16,
      fiber: 3,
      badge: 'healthy',
      icon: '🥚',
      benefits: ['Quick protein', 'Satisfying', 'Easy to make'],
      time: 'dinner'
    },
    {
      id: 'd11',
      name: 'Moong Dal Chilla',
      calories: 180,
      protein: 12,
      carbs: 25,
      fat: 4,
      fiber: 4,
      badge: 'healthy',
      icon: '🥞',
      benefits: ['High protein', 'Low calorie', 'Diabetic friendly'],
      time: 'dinner'
    },
    {
      id: 'd12',
      name: 'Stuffed Capsicum',
      calories: 200,
      protein: 8,
      carbs: 25,
      fat: 8,
      fiber: 5,
      badge: 'healthy',
      icon: '🫑',
      benefits: ['Vitamin C', 'Low calorie', 'Nutritious'],
      time: 'dinner'
    }
  ],
  
  // ============ SNACKS ============
  snacks: [
    {
      id: 's1',
      name: 'Samosa (1 pc)',
      calories: 250,
      protein: 4,
      carbs: 30,
      fat: 14,
      fiber: 2,
      badge: 'unhealthy',
      icon: '🔺',
      benefits: ['Tasty snack', 'Energy boost'],
      time: 'snack'
    },
    {
      id: 's2',
      name: 'Roasted Nuts (30g)',
      calories: 180,
      protein: 5,
      carbs: 8,
      fat: 15,
      fiber: 2,
      badge: 'healthy',
      icon: '🥜',
      benefits: ['Healthy fats', 'Protein', 'Brain food'],
      time: 'snack'
    },
    {
      id: 's3',
      name: 'Bhel Puri',
      calories: 200,
      protein: 5,
      carbs: 35,
      fat: 6,
      fiber: 3,
      badge: 'moderate',
      icon: '🥣',
      benefits: ['Light snack', 'Tangy', 'Low fat'],
      time: 'snack'
    },
    {
      id: 's4',
      name: 'Fruit Chaat',
      calories: 120,
      protein: 2,
      carbs: 28,
      fat: 1,
      fiber: 4,
      badge: 'healthy',
      icon: '🍎',
      benefits: ['Vitamin rich', 'Natural sugar', 'Refreshing'],
      time: 'snack'
    },
    {
      id: 's5',
      name: 'Pakora (4 pcs)',
      calories: 280,
      protein: 5,
      carbs: 25,
      fat: 18,
      fiber: 2,
      badge: 'unhealthy',
      icon: '🧆',
      benefits: ['Comfort food', 'Rainy day snack'],
      time: 'snack'
    },
    {
      id: 's6',
      name: 'Greek Yogurt',
      calories: 130,
      protein: 15,
      carbs: 8,
      fat: 4,
      fiber: 0,
      badge: 'healthy',
      icon: '🥛',
      benefits: ['Probiotic', 'High protein', 'Calcium rich'],
      time: 'snack'
    },
    {
      id: 's7',
      name: 'Protein Bar',
      calories: 200,
      protein: 20,
      carbs: 22,
      fat: 6,
      fiber: 3,
      badge: 'healthy',
      icon: '🍫',
      benefits: ['Convenient', 'High protein', 'Energy boost'],
      time: 'snack'
    },
    {
      id: 's8',
      name: 'Dhokla (3 pcs)',
      calories: 150,
      protein: 5,
      carbs: 25,
      fat: 4,
      fiber: 2,
      badge: 'healthy',
      icon: '🟨',
      benefits: ['Steamed', 'Low fat', 'Fermented'],
      time: 'snack'
    },
    {
      id: 's9',
      name: 'Chips Packet',
      calories: 300,
      protein: 3,
      carbs: 35,
      fat: 18,
      fiber: 2,
      badge: 'unhealthy',
      icon: '🍟',
      benefits: ['Tasty', 'Quick snack'],
      time: 'snack'
    },
    {
      id: 's10',
      name: 'Makhana (Roasted)',
      calories: 100,
      protein: 4,
      carbs: 18,
      fat: 1,
      fiber: 2,
      badge: 'healthy',
      icon: '⚪',
      benefits: ['Low calorie', 'Antioxidants', 'Light'],
      time: 'snack'
    },
    {
      id: 's11',
      name: 'Peanut Butter Toast',
      calories: 250,
      protein: 10,
      carbs: 25,
      fat: 14,
      fiber: 3,
      badge: 'healthy',
      icon: '🥜',
      benefits: ['Protein rich', 'Healthy fats', 'Filling'],
      time: 'snack'
    },
    {
      id: 's12',
      name: 'Vada Pav',
      calories: 350,
      protein: 6,
      carbs: 45,
      fat: 16,
      fiber: 3,
      badge: 'unhealthy',
      icon: '🍔',
      benefits: ['Mumbai special', 'Filling snack'],
      time: 'snack'
    }
  ],
  
  // ============ BEVERAGES ============
  beverages: [
    {
      id: 'bv1',
      name: 'Green Tea',
      calories: 5,
      protein: 0,
      carbs: 1,
      fat: 0,
      fiber: 0,
      badge: 'healthy',
      icon: '🍵',
      benefits: ['Antioxidants', 'Metabolism boost', 'Calming'],
      time: 'beverage'
    },
    {
      id: 'bv2',
      name: 'Masala Chai',
      calories: 80,
      protein: 3,
      carbs: 12,
      fat: 2,
      fiber: 0,
      badge: 'moderate',
      icon: '☕',
      benefits: ['Energizing', 'Digestive aid', 'Traditional'],
      time: 'beverage'
    },
    {
      id: 'bv3',
      name: 'Fresh Orange Juice',
      calories: 120,
      protein: 2,
      carbs: 28,
      fat: 0,
      fiber: 1,
      badge: 'healthy',
      icon: '🍊',
      benefits: ['Vitamin C', 'Immune boost', 'Refreshing'],
      time: 'beverage'
    },
    {
      id: 'bv4',
      name: 'Cold Coffee',
      calories: 180,
      protein: 4,
      carbs: 30,
      fat: 5,
      fiber: 0,
      badge: 'moderate',
      icon: '☕',
      benefits: ['Caffeine boost', 'Refreshing', 'Energy'],
      time: 'beverage'
    },
    {
      id: 'bv5',
      name: 'Lassi (Sweet)',
      calories: 200,
      protein: 6,
      carbs: 35,
      fat: 5,
      fiber: 0,
      badge: 'moderate',
      icon: '🥛',
      benefits: ['Probiotic', 'Cooling', 'Calcium rich'],
      time: 'beverage'
    },
    {
      id: 'bv6',
      name: 'Buttermilk (Chaas)',
      calories: 60,
      protein: 3,
      carbs: 8,
      fat: 2,
      fiber: 0,
      badge: 'healthy',
      icon: '🥛',
      benefits: ['Digestive', 'Probiotic', 'Low calorie'],
      time: 'beverage'
    },
    {
      id: 'bv7',
      name: 'Coconut Water',
      calories: 45,
      protein: 1,
      carbs: 10,
      fat: 0,
      fiber: 0,
      badge: 'healthy',
      icon: '🥥',
      benefits: ['Electrolytes', 'Hydrating', 'Natural'],
      time: 'beverage'
    },
    {
      id: 'bv8',
      name: 'Mango Shake',
      calories: 280,
      protein: 6,
      carbs: 50,
      fat: 6,
      fiber: 2,
      badge: 'moderate',
      icon: '🥭',
      benefits: ['Vitamin A', 'Energy', 'Tasty'],
      time: 'beverage'
    },
    {
      id: 'bv9',
      name: 'Black Coffee',
      calories: 5,
      protein: 0,
      carbs: 1,
      fat: 0,
      fiber: 0,
      badge: 'healthy',
      icon: '☕',
      benefits: ['Zero calorie', 'Mental focus', 'Metabolism'],
      time: 'beverage'
    },
    {
      id: 'bv10',
      name: 'Sugarcane Juice',
      calories: 180,
      protein: 1,
      carbs: 45,
      fat: 0,
      fiber: 0,
      badge: 'moderate',
      icon: '🧃',
      benefits: ['Instant energy', 'Iron source', 'Cooling'],
      time: 'beverage'
    },
    {
      id: 'bv11',
      name: 'Protein Shake',
      calories: 200,
      protein: 25,
      carbs: 10,
      fat: 5,
      fiber: 2,
      badge: 'healthy',
      icon: '🥤',
      benefits: ['Muscle recovery', 'High protein', 'Post workout'],
      time: 'beverage'
    },
    {
      id: 'bv12',
      name: 'Soft Drink (Cola)',
      calories: 150,
      protein: 0,
      carbs: 40,
      fat: 0,
      fiber: 0,
      badge: 'unhealthy',
      icon: '🥤',
      benefits: ['Refreshing taste'],
      time: 'beverage'
    }
  ],
  
  // ============ FRUITS ============
  fruits: [
    {
      id: 'f1',
      name: 'Apple',
      calories: 95,
      protein: 0.5,
      carbs: 25,
      fat: 0.3,
      fiber: 4,
      badge: 'healthy',
      icon: '🍎',
      benefits: ['Fiber rich', 'Heart healthy', 'Antioxidants'],
      time: 'anytime'
    },
    {
      id: 'f2',
      name: 'Banana',
      calories: 105,
      protein: 1.3,
      carbs: 27,
      fat: 0.4,
      fiber: 3,
      badge: 'healthy',
      icon: '🍌',
      benefits: ['Potassium', 'Energy boost', 'Pre-workout'],
      time: 'anytime'
    },
    {
      id: 'f3',
      name: 'Orange',
      calories: 62,
      protein: 1.2,
      carbs: 15,
      fat: 0.2,
      fiber: 3,
      badge: 'healthy',
      icon: '🍊',
      benefits: ['Vitamin C', 'Immune boost', 'Hydrating'],
      time: 'anytime'
    },
    {
      id: 'f4',
      name: 'Mango',
      calories: 135,
      protein: 1,
      carbs: 35,
      fat: 0.5,
      fiber: 2,
      badge: 'healthy',
      icon: '🥭',
      benefits: ['Vitamin A', 'Antioxidants', 'Digestion'],
      time: 'anytime'
    },
    {
      id: 'f5',
      name: 'Grapes (1 cup)',
      calories: 104,
      protein: 1,
      carbs: 27,
      fat: 0.2,
      fiber: 1,
      badge: 'healthy',
      icon: '🍇',
      benefits: ['Antioxidants', 'Heart health', 'Hydrating'],
      time: 'anytime'
    },
    {
      id: 'f6',
      name: 'Watermelon (2 cups)',
      calories: 92,
      protein: 2,
      carbs: 23,
      fat: 0.5,
      fiber: 1,
      badge: 'healthy',
      icon: '🍉',
      benefits: ['Hydrating', 'Low calorie', 'Lycopene'],
      time: 'anytime'
    },
    {
      id: 'f7',
      name: 'Papaya',
      calories: 120,
      protein: 2,
      carbs: 30,
      fat: 0.4,
      fiber: 5,
      badge: 'healthy',
      icon: '🍈',
      benefits: ['Digestive enzyme', 'Vitamin C', 'Skin health'],
      time: 'anytime'
    },
    {
      id: 'f8',
      name: 'Pomegranate',
      calories: 144,
      protein: 3,
      carbs: 33,
      fat: 2,
      fiber: 7,
      badge: 'healthy',
      icon: '🔴',
      benefits: ['Antioxidants', 'Heart health', 'Anti-inflammatory'],
      time: 'anytime'
    },
    {
      id: 'f9',
      name: 'Guava',
      calories: 68,
      protein: 2.5,
      carbs: 14,
      fat: 1,
      fiber: 5,
      badge: 'healthy',
      icon: '🍐',
      benefits: ['Vitamin C', 'Fiber rich', 'Immunity boost'],
      time: 'anytime'
    },
    {
      id: 'f10',
      name: 'Pineapple (1 cup)',
      calories: 82,
      protein: 1,
      carbs: 22,
      fat: 0.2,
      fiber: 2,
      badge: 'healthy',
      icon: '🍍',
      benefits: ['Bromelain enzyme', 'Vitamin C', 'Digestion'],
      time: 'anytime'
    },
    {
      id: 'f11',
      name: 'Strawberries (1 cup)',
      calories: 50,
      protein: 1,
      carbs: 12,
      fat: 0.5,
      fiber: 3,
      badge: 'healthy',
      icon: '🍓',
      benefits: ['Low calorie', 'Antioxidants', 'Vitamin C'],
      time: 'anytime'
    },
    {
      id: 'f12',
      name: 'Chikoo (2 pcs)',
      calories: 140,
      protein: 1,
      carbs: 34,
      fat: 1,
      fiber: 5,
      badge: 'moderate',
      icon: '🥝',
      benefits: ['Energy', 'Iron', 'Natural sweetness'],
      time: 'anytime'
    }
  ],
  
  // ============ GYM/FITNESS FOODS ============
  gymFoods: [
    {
      id: 'g1',
      name: 'Chicken Breast (150g)',
      calories: 250,
      protein: 45,
      carbs: 0,
      fat: 6,
      fiber: 0,
      badge: 'healthy',
      icon: '🍗',
      benefits: ['Lean protein', 'Muscle building', 'Low fat'],
      time: 'gym'
    },
    {
      id: 'g2',
      name: 'Whey Protein Shake',
      calories: 120,
      protein: 24,
      carbs: 3,
      fat: 2,
      fiber: 0,
      badge: 'healthy',
      icon: '🥤',
      benefits: ['Fast absorbing', 'Muscle recovery', 'Post workout'],
      time: 'gym'
    },
    {
      id: 'g3',
      name: 'Brown Rice (1 cup)',
      calories: 220,
      protein: 5,
      carbs: 45,
      fat: 2,
      fiber: 4,
      badge: 'healthy',
      icon: '🍚',
      benefits: ['Complex carbs', 'Sustained energy', 'Fiber rich'],
      time: 'gym'
    },
    {
      id: 'g4',
      name: 'Sweet Potato',
      calories: 180,
      protein: 4,
      carbs: 42,
      fat: 0.2,
      fiber: 6,
      badge: 'healthy',
      icon: '🍠',
      benefits: ['Pre-workout', 'Complex carbs', 'Vitamin A'],
      time: 'gym'
    },
    {
      id: 'g5',
      name: 'Egg Whites (5)',
      calories: 80,
      protein: 18,
      carbs: 1,
      fat: 0,
      fiber: 0,
      badge: 'healthy',
      icon: '🥚',
      benefits: ['Pure protein', 'Zero fat', 'Muscle building'],
      time: 'gym'
    },
    {
      id: 'g6',
      name: 'Salmon (150g)',
      calories: 280,
      protein: 35,
      carbs: 0,
      fat: 15,
      fiber: 0,
      badge: 'healthy',
      icon: '🐟',
      benefits: ['Omega-3', 'High protein', 'Healthy fats'],
      time: 'gym'
    },
    {
      id: 'g7',
      name: 'Quinoa (1 cup)',
      calories: 220,
      protein: 8,
      carbs: 40,
      fat: 3.5,
      fiber: 5,
      badge: 'healthy',
      icon: '🥣',
      benefits: ['Complete protein', 'Complex carbs', 'Minerals'],
      time: 'gym'
    },
    {
      id: 'g8',
      name: 'Greek Yogurt (200g)',
      calories: 130,
      protein: 20,
      carbs: 8,
      fat: 2,
      fiber: 0,
      badge: 'healthy',
      icon: '🥛',
      benefits: ['High protein', 'Probiotics', 'Calcium'],
      time: 'gym'
    },
    {
      id: 'g9',
      name: 'Almonds (30g)',
      calories: 170,
      protein: 6,
      carbs: 6,
      fat: 15,
      fiber: 3,
      badge: 'healthy',
      icon: '🥜',
      benefits: ['Healthy fats', 'Vitamin E', 'Energy dense'],
      time: 'gym'
    },
    {
      id: 'g10',
      name: 'Cottage Cheese (Paneer 100g)',
      calories: 265,
      protein: 18,
      carbs: 3,
      fat: 20,
      fiber: 0,
      badge: 'healthy',
      icon: '🧀',
      benefits: ['Slow release protein', 'Calcium', 'Night time protein'],
      time: 'gym'
    },
    {
      id: 'g11',
      name: 'Oats with Banana',
      calories: 280,
      protein: 8,
      carbs: 50,
      fat: 5,
      fiber: 6,
      badge: 'healthy',
      icon: '🥣',
      benefits: ['Pre-workout', 'Sustained energy', 'Fiber'],
      time: 'gym'
    },
    {
      id: 'g12',
      name: 'Tuna (1 can)',
      calories: 150,
      protein: 33,
      carbs: 0,
      fat: 1,
      fiber: 0,
      badge: 'healthy',
      icon: '🐟',
      benefits: ['Lean protein', 'Omega-3', 'Low calorie'],
      time: 'gym'
    }
  ],
  
  // ============ FAST FOOD (Limit) ============
  fastFood: [
    {
      id: 'ff1',
      name: 'Pizza Slice',
      calories: 300,
      protein: 12,
      carbs: 35,
      fat: 14,
      fiber: 2,
      badge: 'unhealthy',
      icon: '🍕',
      benefits: ['Tasty treat', 'Occasional indulgence'],
      time: 'anytime'
    },
    {
      id: 'ff2',
      name: 'Burger',
      calories: 450,
      protein: 22,
      carbs: 40,
      fat: 24,
      fiber: 2,
      badge: 'unhealthy',
      icon: '🍔',
      benefits: ['Protein source', 'Satisfying'],
      time: 'anytime'
    },
    {
      id: 'ff3',
      name: 'French Fries (Medium)',
      calories: 380,
      protein: 4,
      carbs: 48,
      fat: 19,
      fiber: 4,
      badge: 'unhealthy',
      icon: '🍟',
      benefits: ['Comfort food', 'Energy dense'],
      time: 'anytime'
    },
    {
      id: 'ff4',
      name: 'Fried Chicken (2 pcs)',
      calories: 450,
      protein: 28,
      carbs: 18,
      fat: 30,
      fiber: 1,
      badge: 'unhealthy',
      icon: '🍗',
      benefits: ['High protein', 'Crispy texture'],
      time: 'anytime'
    },
    {
      id: 'ff5',
      name: 'Hot Dog',
      calories: 310,
      protein: 11,
      carbs: 25,
      fat: 18,
      fiber: 1,
      badge: 'unhealthy',
      icon: '🌭',
      benefits: ['Quick meal', 'Portable'],
      time: 'anytime'
    },
    {
      id: 'ff6',
      name: 'Nachos with Cheese',
      calories: 400,
      protein: 8,
      carbs: 45,
      fat: 22,
      fiber: 3,
      badge: 'unhealthy',
      icon: '🧀',
      benefits: ['Party snack', 'Shareable'],
      time: 'anytime'
    },
    {
      id: 'ff7',
      name: 'Momos (6 pcs)',
      calories: 250,
      protein: 10,
      carbs: 30,
      fat: 10,
      fiber: 2,
      badge: 'moderate',
      icon: '🥟',
      benefits: ['Steamed option', 'Protein content'],
      time: 'anytime'
    },
    {
      id: 'ff8',
      name: 'Pav Bhaji',
      calories: 400,
      protein: 10,
      carbs: 55,
      fat: 18,
      fiber: 5,
      badge: 'moderate',
      icon: '🍛',
      benefits: ['Vegetable rich', 'Street food favorite'],
      time: 'anytime'
    },
    {
      id: 'ff9',
      name: 'Spring Roll (2 pcs)',
      calories: 220,
      protein: 5,
      carbs: 25,
      fat: 12,
      fiber: 2,
      badge: 'moderate',
      icon: '🥢',
      benefits: ['Vegetable filling', 'Crispy texture'],
      time: 'anytime'
    },
    {
      id: 'ff10',
      name: 'Maggi Noodles',
      calories: 380,
      protein: 8,
      carbs: 55,
      fat: 15,
      fiber: 2,
      badge: 'unhealthy',
      icon: '🍜',
      benefits: ['Quick meal', 'Comfort food'],
      time: 'anytime'
    },
    {
      id: 'ff11',
      name: 'Pasta (Creamy)',
      calories: 450,
      protein: 12,
      carbs: 55,
      fat: 20,
      fiber: 3,
      badge: 'moderate',
      icon: '🍝',
      benefits: ['Carb rich', 'Filling'],
      time: 'anytime'
    },
    {
      id: 'ff12',
      name: 'Ice Cream (1 scoop)',
      calories: 200,
      protein: 3,
      carbs: 25,
      fat: 10,
      fiber: 0,
      badge: 'unhealthy',
      icon: '🍦',
      benefits: ['Dessert treat', 'Calcium source'],
      time: 'anytime'
    }
  ]
};

// ============ HELPER FUNCTIONS ============

// Get all foods in a flat array
function getAllFoodsArray() {
  const allFoods = [];
  Object.keys(foodList).forEach(category => {
    foodList[category].forEach(food => {
      allFoods.push({ ...food, category: category });
    });
  });
  return allFoods;
}

// Get foods by category
function getFoodsByCategory(category) {
  return foodList[category] || [];
}

// Search foods by name
function searchFoods(query) {
  const allFoods = getAllFoodsArray();
  return allFoods.filter(food => 
    food.name.toLowerCase().includes(query.toLowerCase())
  );
}

// Get food by ID
function getFoodById(id) {
  const allFoods = getAllFoodsArray();
  return allFoods.find(food => food.id === id);
}

// Get category names
function getCategoryNames() {
  return Object.keys(foodList);
}

// Get category display names
const categoryDisplayNames = {
  breakfast: '🌅 Breakfast',
  lunch: '☀️ Lunch',
  dinner: '🌙 Dinner',
  snacks: '🍿 Snacks',
  beverages: '🥤 Beverages',
  fruits: '🍎 Fruits',
  gymFoods: '💪 Gym Foods',
  fastFood: '🍔 Fast Food'
};

// Export for use
window.foodListData = {
  foodList,
  getAllFoodsArray,
  getFoodsByCategory,
  searchFoods,
  getFoodById,
  getCategoryNames,
  categoryDisplayNames
};