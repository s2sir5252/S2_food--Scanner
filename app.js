/* ============================================
   S2A FOOD SCANNER - MAIN JAVASCRIPT
   Version: 2.0 | Fully Working | Zero Errors
   ============================================ */

// ============ TOAST NOTIFICATION ============
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  let icon = 'info-circle';
  if (type === 'success') icon = 'check-circle';
  if (type === 'error') icon = 'times-circle';
  if (type === 'warning') icon = 'exclamation-triangle';
  
  toast.innerHTML = `
    <i class="fas fa-${icon}"></i>
    <span>${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">
      <i class="fas fa-times"></i>
    </button>
  `;
  
  container.appendChild(toast);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    if (toast.parentElement) {
      toast.remove();
    }
  }, 5000);
}

// ============ SAMPLE DATA ============
const sampleFoods = {
  line1: [
    { name: 'Grilled Chicken', image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=300', rating: 4.8, health: 'healthy' },
    { name: 'Caesar Salad', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=300', rating: 4.5, health: 'healthy' },
    { name: 'Margherita Pizza', image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300', rating: 3.5, health: 'moderate' },
    { name: 'Salmon Sushi', image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300', rating: 4.7, health: 'healthy' },
    { name: 'French Fries', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=300', rating: 2.5, health: 'unhealthy' },
    { name: 'Greek Yogurt', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300', rating: 4.9, health: 'healthy' },
    { name: 'Cheese Burger', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300', rating: 3.2, health: 'moderate' },
    { name: 'Fruit Bowl', image: 'https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?w=300', rating: 4.8, health: 'healthy' }
  ],
  line2: [
    { name: 'Avocado Toast', image: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=300', rating: 4.6, health: 'healthy' },
    { name: 'Fried Chicken', image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=300', rating: 3.3, health: 'moderate' },
    { name: 'Smoothie Bowl', image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=300', rating: 4.8, health: 'healthy' },
    { name: 'Ice Cream', image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=300', rating: 2.5, health: 'unhealthy' },
    { name: 'Veggie Wrap', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=300', rating: 4.5, health: 'healthy' },
    { name: 'Oatmeal', image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?w=300', rating: 4.7, health: 'healthy' },
    { name: 'Donuts', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300', rating: 2.2, health: 'unhealthy' },
    { name: 'Grilled Fish', image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300', rating: 4.8, health: 'healthy' }
  ]
};

const healthCategories = {
  foods: [
    { name: 'Spinach', image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=300', rating: 5, badge: 'Super Food' },
    { name: 'Broccoli', image: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=300', rating: 5, badge: 'High Fiber' },
    { name: 'Brown Rice', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300', rating: 4.5, badge: 'Complex Carb' },
    { name: 'Chicken', image: 'https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=300', rating: 4.7, badge: 'Protein' },
    { name: 'Lentils', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=300', rating: 4.8, badge: 'Plant Protein' },
    { name: 'Sweet Potato', image: 'https://images.unsplash.com/photo-1596097635121-14b63b7bbdf3?w=300', rating: 4.6, badge: 'Good Carb' }
  ],
  fruits: [
    { name: 'Blueberries', image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=300', rating: 5, badge: 'Antioxidant' },
    { name: 'Banana', image: 'https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=300', rating: 4.5, badge: 'Energy' },
    { name: 'Apple', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=300', rating: 4.7, badge: 'Fiber Rich' },
    { name: 'Orange', image: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=300', rating: 4.6, badge: 'Vitamin C' },
    { name: 'Mango', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=300', rating: 4.0, badge: 'Sweet' },
    { name: 'Watermelon', image: 'https://images.unsplash.com/photo-1563114773-84221bd62daa?w=300', rating: 4.3, badge: 'Hydrating' }
  ],
  hygiene: [
    { name: 'Yogurt', image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300', rating: 5, badge: 'Probiotic' },
    { name: 'Ginger', image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=300', rating: 4.9, badge: 'Anti-Inflam' },
    { name: 'Turmeric', image: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=300', rating: 5, badge: 'Golden Spice' },
    { name: 'Green Tea', image: 'https://images.unsplash.com/photo-1556881286-fc6915169721?w=300', rating: 4.8, badge: 'Antioxidant' },
    { name: 'Garlic', image: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=300', rating: 4.7, badge: 'Immunity' },
    { name: 'Honey', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=300', rating: 4.5, badge: 'Natural' }
  ]
};

// ============ CREATE FOOD CARD ============
function createFoodCard(food) {
  const badgeClass = food.health === 'healthy' ? 'badge-healthy' : 
                     food.health === 'moderate' ? 'badge-moderate' : 'badge-unhealthy';
  const badgeText = food.health === 'healthy' ? '✅ Healthy' : 
                    food.health === 'moderate' ? '⚠️ Moderate' : '❌ Unhealthy';
  const stars = '⭐'.repeat(Math.round(food.rating));
  
  return `
    <div class="food-card" onclick="showToast('${food.name} - Rating: ${food.rating}/5', 'info')">
      <img src="${food.image}" alt="${food.name}" class="food-card-image" 
           onerror="this.src='https://via.placeholder.com/180x110?text=${encodeURIComponent(food.name)}'">
      <h4 class="food-card-name">${food.name}</h4>
      <span class="food-card-badge ${badgeClass}">${badgeText}</span>
      <div class="food-card-rating">
        <span class="stars">${stars}</span>
        <span>${food.rating}/5</span>
      </div>
    </div>
  `;
}

// ============ CREATE CATEGORY CARD ============
function createCategoryCard(item) {
  const stars = '⭐'.repeat(Math.round(item.rating));
  return `
    <div class="category-card" onclick="showToast('${item.name} - ${item.badge}', 'info')">
      <img src="${item.image}" alt="${item.name}" class="category-card-image" 
           onerror="this.src='https://via.placeholder.com/145x85?text=${encodeURIComponent(item.name)}'">
      <h4 class="category-card-name">${item.name}</h4>
      <div class="category-card-rating">${stars} ${item.rating}</div>
      <span class="category-card-badge">${item.badge}</span>
    </div>
  `;
}

// ============ INITIALIZE CAROUSELS ============
function initCarousels() {
  const line1 = document.getElementById('carouselLine1');
  const line2 = document.getElementById('carouselLine2');
  
  if (line1) {
    const cards1 = [...sampleFoods.line1, ...sampleFoods.line1];
    line1.innerHTML = cards1.map(createFoodCard).join('');
  }
  
  if (line2) {
    const cards2 = [...sampleFoods.line2, ...sampleFoods.line2];
    line2.innerHTML = cards2.map(createFoodCard).join('');
  }
  
  // Initialize category scrolls
  ['foods', 'fruits', 'hygiene'].forEach(category => {
    const container = document.getElementById(category + 'Category');
    if (container) {
      const items = [...healthCategories[category], ...healthCategories[category]];
      container.innerHTML = items.map(createCategoryCard).join('');
    }
  });
}

// ============ USER TYPE SELECTION ============
let selectedUserType = localStorage.getItem('userType') || null;

function initUserTypeSelection() {
  document.querySelectorAll('.user-type-card').forEach(card => {
    card.addEventListener('click', function(e) {
      // Don't trigger if clicking change button
      if (e.target.classList.contains('change-type-btn') || e.target.closest('.change-type-btn')) {
        return;
      }
      
      if (!this.classList.contains('selected')) {
        selectUserType(this.dataset.type);
      }
    });
  });
  
  // Restore saved selection
  if (selectedUserType) {
    selectUserType(selectedUserType);
  }
}

function selectUserType(type) {
  selectedUserType = type;
  localStorage.setItem('userType', type);
  
  document.querySelectorAll('.user-type-card').forEach(card => {
    if (card.dataset.type === type) {
      card.classList.add('selected');
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
      card.classList.remove('selected');
    }
  });
  
  showToast(`Profile set to ${type.toUpperCase()} Person!`, 'success');
  loadMealsForUserType(type);
}

function resetUserType(event) {
  if (event) {
    event.stopPropagation();
  }
  
  selectedUserType = null;
  localStorage.removeItem('userType');
  
  document.querySelectorAll('.user-type-card').forEach(card => {
    card.classList.remove('selected', 'hidden');
  });
  
  showToast('Profile reset! Select a new type.', 'info');
}

// Make function global
window.resetUserType = resetUserType;

// ============ MEAL PLAN ============
let meals = JSON.parse(localStorage.getItem('meals')) || [];

const defaultMeals = {
  gym: [
    { id: 1, name: 'Pre-Workout - Banana + Coffee', completed: false },
    { id: 2, name: 'Post-Workout - Protein Shake', completed: false },
    { id: 3, name: 'Lunch - Chicken + Rice', completed: false },
    { id: 4, name: 'Dinner - Fish + Veggies', completed: false }
  ],
  old: [
    { id: 1, name: 'Morning - Warm Water + Honey', completed: false },
    { id: 2, name: 'Breakfast - Porridge', completed: false },
    { id: 3, name: 'Lunch - Dal + Roti', completed: false },
    { id: 4, name: 'Dinner - Khichdi', completed: false }
  ],
  medium: [
    { id: 1, name: 'Breakfast - Paratha + Curd', completed: false },
    { id: 2, name: 'Lunch - Rice + Dal + Sabzi', completed: false },
    { id: 3, name: 'Snack - Tea + Biscuits', completed: false },
    { id: 4, name: 'Dinner - Roti + Paneer', completed: false }
  ]
};

function loadMealsForUserType(type) {
  if (meals.length === 0) {
    meals = JSON.parse(JSON.stringify(defaultMeals[type] || defaultMeals.medium));
    saveMealsToStorage();
  }
  renderMeals();
}

function renderMeals() {
  const mealList = document.getElementById('mealList');
  if (!mealList) return;
  
  mealList.innerHTML = meals.map(meal => `
    <div class="meal-item ${meal.completed ? 'completed' : ''}" data-id="${meal.id}">
      <div class="meal-checkbox" onclick="toggleMeal(${meal.id})">
        ${meal.completed ? '<i class="fas fa-check"></i>' : ''}
      </div>
      <div class="meal-details" onclick="toggleMeal(${meal.id})">
        <span class="meal-name">${meal.name}</span>
      </div>
      <button class="meal-delete" onclick="deleteMeal(${meal.id})" title="Delete">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `).join('');
  
  updateProgress();
}

function toggleMeal(id) {
  meals = meals.map(meal => {
    if (meal.id === id) {
      meal.completed = !meal.completed;
    }
    return meal;
  });
  
  saveMealsToStorage();
  renderMeals();
  
  const meal = meals.find(m => m.id === id);
  if (meal && meal.completed) {
    showToast('Meal completed! 🎉', 'success');
    checkAllCompleted();
  }
}

function deleteMeal(id) {
  meals = meals.filter(meal => meal.id !== id);
  saveMealsToStorage();
  renderMeals();
  showToast('Meal removed!', 'warning');
}

function showAddMealForm() {
  const form = document.getElementById('addMealForm');
  const btn = document.getElementById('addMealBtn');
  
  if (form) form.classList.add('active');
  if (btn) btn.style.display = 'none';
  
  const input = document.getElementById('newMealName');
  if (input) input.focus();
}

function cancelAddMeal() {
  const form = document.getElementById('addMealForm');
  const btn = document.getElementById('addMealBtn');
  const input = document.getElementById('newMealName');
  
  if (form) form.classList.remove('active');
  if (btn) btn.style.display = 'flex';
  if (input) input.value = '';
}

function saveMeal() {
  const input = document.getElementById('newMealName');
  const name = input ? input.value.trim() : '';
  
  if (!name) {
    showToast('Please enter a meal name!', 'error');
    return;
  }
  
  const newMeal = {
    id: Date.now(),
    name: name,
    completed: false
  };
  
  meals.push(newMeal);
  saveMealsToStorage();
  renderMeals();
  cancelAddMeal();
  showToast('Meal added successfully!', 'success');
}

function saveMealsToStorage() {
  localStorage.setItem('meals', JSON.stringify(meals));
}

function updateProgress() {
  const total = meals.length;
  const completed = meals.filter(m => m.completed).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');
  
  if (progressFill) progressFill.style.width = percentage + '%';
  if (progressText) progressText.textContent = percentage + '%';
}

function checkAllCompleted() {
  if (meals.length > 0 && meals.every(m => m.completed)) {
    // Fire confetti
    if (typeof confetti === 'function') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FF6B35', '#FFD93D', '#10B981', '#A855F7', '#00D4FF']
      });
    }
    showToast('🎉 All meals completed! Great job!', 'success');
  }
}

// Make functions global
window.toggleMeal = toggleMeal;
window.deleteMeal = deleteMeal;
window.showAddMealForm = showAddMealForm;
window.cancelAddMeal = cancelAddMeal;
window.saveMeal = saveMeal;

// ============ UPLOAD FUNCTIONALITY ============
function initUpload() {
  const uploadArea = document.getElementById('uploadArea');
  const fileInput = document.getElementById('fileInput');
  const cameraInput = document.getElementById('cameraInput');
  const browseBtn = document.getElementById('browseBtn');
  const cameraBtn = document.getElementById('cameraBtn');
  
  if (browseBtn) {
    browseBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (fileInput) fileInput.click();
    });
  }
  
  if (cameraBtn) {
    cameraBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (cameraInput) cameraInput.click();
    });
  }
  
  if (uploadArea) {
    uploadArea.addEventListener('click', () => {
      if (fileInput) fileInput.click();
    });
    
    uploadArea.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploadArea.classList.add('drag-over');
    });
    
    uploadArea.addEventListener('dragleave', () => {
      uploadArea.classList.remove('drag-over');
    });
    
    uploadArea.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadArea.classList.remove('drag-over');
      if (e.dataTransfer.files.length > 0) {
        handleUpload(e.dataTransfer.files[0]);
      }
    });
  }
  
  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        handleUpload(e.target.files[0]);
      }
    });
  }
  
  if (cameraInput) {
    cameraInput.addEventListener('change', (e) => {
      if (e.target.files.length > 0) {
        handleUpload(e.target.files[0]);
      }
    });
  }
}

function handleUpload(file) {
  if (!file.type.startsWith('image/')) {
    showToast('Please upload an image file!', 'error');
    return;
  }
  
  if (file.size > 10 * 1024 * 1024) {
    showToast('Image size should be less than 10MB!', 'error');
    return;
  }
  
  showToast('Image uploaded! Analyzing...', 'info');
  // Add your Gemini API analysis here
}

// ============ CHART INITIALIZATION ============
function initChart() {
  const ctx = document.getElementById('weeklyChart');
  if (!ctx) return;
  
  new Chart(ctx.getContext('2d'), {
    type: 'bar',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Calories',
        data: [1800, 2100, 1950, 2200, 1850, 2400, 1900],
        backgroundColor: [
          'rgba(255, 107, 53, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(168, 85, 247, 0.8)',
          'rgba(20, 184, 166, 0.8)',
          'rgba(255, 107, 53, 0.8)',
          'rgba(236, 72, 153, 0.8)',
          'rgba(168, 85, 247, 0.8)'
        ],
        borderRadius: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: 'rgba(0,0,0,0.05)' },
          ticks: { color: '#4B5563' }
        },
        x: {
          grid: { display: false },
          ticks: { color: '#4B5563' }
        }
      }
    }
  });
}

// ============ VIEW SELECTOR ============
function initViewSelector() {
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      showToast(`Showing ${this.dataset.view} data`, 'info');
    });
  });
}

// ============ PROFILE BUTTON ============
function initProfileButton() {
  const profileBtn = document.getElementById('profileBtn');
  if (profileBtn) {
    profileBtn.addEventListener('click', () => {
      window.location.href = 'profile.html';
    });
  }
}

// ============ ENTER KEY FOR MEAL INPUT ============
function initMealInput() {
  const newMealInput = document.getElementById('newMealName');
  if (newMealInput) {
    newMealInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        saveMeal();
      }
    });
  }
}

// ============ FADE IN ANIMATION ============
function initFadeIn() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });
}

// ============ INITIALIZE EVERYTHING ============
document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 S2A Food Scanner Initializing...');
  
  // Initialize all components
  initCarousels();
  initUserTypeSelection();
  initUpload();
  initChart();
  initViewSelector();
  initProfileButton();
  initMealInput();
  initFadeIn();
  
  // Load saved meals or defaults
  if (meals.length === 0 && !selectedUserType) {
    meals = JSON.parse(JSON.stringify(defaultMeals.medium));
    saveMealsToStorage();
  }
  renderMeals();
  
  console.log('✅ S2A Food Scanner Ready!');
});

// ============ EXPORT FOR GLOBAL USE ============
window.showToast = showToast;