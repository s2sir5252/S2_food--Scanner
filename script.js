// ============================================
// S2A FOOD SCANNER - MAIN APPLICATION SCRIPT
// Version: 2.0 | AI Scanner Integration
// ============================================

// ============ GLOBAL VARIABLES ============
let currentFoodData = null;
let meals = JSON.parse(localStorage.getItem('meals')) || [];
let scanHistory = JSON.parse(localStorage.getItem('scanHistory')) || [];
let isFoodSelectionOpen = false;

// AI Scanner Variables
let selectedImageFile = null;
let selectedImageBase64 = null;
let isScanning = false; // Prevent duplicate API calls

// Today's Food Plan Variables
let todayPlan = JSON.parse(localStorage.getItem('todayPlan')) || [];
let consumedMeals = JSON.parse(localStorage.getItem('consumedMeals')) || [];
let currentFilter = 'all';
let currentSearchQuery = '';

// Daily calorie goals based on user type
const dailyGoals = {
  gym: 2500,
  old: 1800,
  regular: 2000
};

// Profile Info Data
const profileInfoData = {
  default: {
    text: "Select a profile to get a personalized nutrition strategy tailored to your lifestyle and goals.",
    list: []
  },
  gym: {
    text: "",
    list: [
      { icon: "fa-fire-flame-curved", text: "Higher calorie goal" },
      { icon: "fa-drumstick-bite", text: "Protein focused meals" },
      { icon: "fa-bed", text: "Muscle recovery priority" },
      { icon: "fa-bolt", text: "Performance optimized plan" }
    ]
  },
  old: {
    text: "",
    list: [
      { icon: "fa-scale-balanced", text: "Balanced low-calorie meals" },
      { icon: "fa-leaf", text: "Fiber-rich foods" },
      { icon: "fa-heart-pulse", text: "Easy digestion priority" },
      { icon: "fa-heart", text: "Heart-friendly nutrition" }
    ]
  },
  regular: {
    text: "",
    list: [
      { icon: "fa-chart-pie", text: "Balanced daily intake" },
      { icon: "fa-bullseye", text: "Moderate calorie target" },
      { icon: "fa-seedling", text: "Healthy lifestyle support" },
      { icon: "fa-spa", text: "General wellness focus" }
    ]
  }
};

// Floating Fruits/Veggies Emojis
const fruitsAndVeggies = [
  '🍎', '🍊', '🍋', '🍇', '🍓', '🍑', '🍒', '🥝', '🍌', '🍍', 
  '🥭', '🍐', '🫐', '🍉', '🍈', '🥑', '🍏', '🍅', '🥕', '🌽', 
  '🥦', '🍆', '🥒', '🌶️', '🫑', '🥬', '🧄', '🧅', '🥔', '🍠',
  '🥐', '🥗', '🥙', '🥚', '🧀', '🥜', '🫘', '🥣', '🍯', '🥛'
];


// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
  console.log('🚀 S2A Food Scanner Initializing...');
  
  // Check API key (show warning but don't block)
  checkApiKey();
  
  // Check if food database exists
  if (typeof window.foodDatabase === 'undefined') {
    console.warn('⚠️ foodData.js not loaded - using fallback');
  } else {
    console.log('✅ Food Database Connected!');
    loadCarouselData();
    loadCategoryData();
  }
  
  // Initialize all sections
  initFloatingFruits();
  initUploadHandlers();
  initUserTypeSelection();
  initFadeInAnimation();
  initViewSelector();
  initWeeklyChart();
  initTodayFoodPlan();
  initProfileInfo();
  initPopupEventListeners();
  
  console.log('✅ App Initialized Successfully!');
});


// ============================================
// API KEY MANAGEMENT
// ============================================

/**
 * Check if Gemini API key exists in localStorage
 * If not, show warning and optionally redirect to profile page
 */
function checkApiKey() {
  const apiKey = localStorage.getItem('gemini_api_key');
  if (!apiKey) {
    showToast('Please add Gemini API Key in profile page', 'warning');
    setTimeout(() => {
      if (confirm('Gemini API Key is required for AI Food Scanning. Go to Profile page to add it?')) {
        window.location.href = 'profile.html';
      }
    }, 500);
    return false;
  }
  return true;
}

/**
 * Get API key from localStorage
 */
function getApiKey() {
  return localStorage.getItem('gemini_api_key');
}


// ============================================
// FLOATING FRUITS BACKGROUND
// ============================================

function initFloatingFruits() {
  const container = document.getElementById('floatingFruits');
  if (!container) return;
  
  // Create initial batch
  for (let i = 0; i < 30; i++) {
    setTimeout(() => createFloatingEmoji(), i * 150);
  }
  
  // Continuous creation
  setInterval(createFloatingEmoji, 2000);
}

function createFloatingEmoji() {
  const container = document.getElementById('floatingFruits');
  if (!container) return;
  
  const emoji = document.createElement('div');
  emoji.className = 'floating-emoji';
  emoji.textContent = fruitsAndVeggies[Math.floor(Math.random() * fruitsAndVeggies.length)];
  
  // Random properties
  const size = 1 + Math.random() * 1.5;
  const startX = Math.random() * 100;
  const duration = 20 + Math.random() * 30;
  const delay = Math.random() * 5;
  const opacity = 0.05 + Math.random() * 0.07;
  
  emoji.style.cssText = `
    left: ${startX}%;
    font-size: ${size}rem;
    opacity: ${opacity};
    animation-duration: ${duration}s;
    animation-delay: ${delay}s;
  `;
  
  container.appendChild(emoji);
  
  // Remove after animation
  setTimeout(() => {
    if (emoji.parentElement) emoji.remove();
  }, (duration + delay) * 1000);
}


// ============================================
// TOAST NOTIFICATIONS
// ============================================

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) {
    console.warn('Toast container not found');
    return;
  }
  
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  
  const icons = { 
    success: 'check-circle', 
    error: 'times-circle', 
    warning: 'exclamation-triangle', 
    info: 'info-circle' 
  };
  
  toast.innerHTML = `
    <i class="fas fa-${icons[type] || icons.info}"></i>
    <span>${message}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">
      <i class="fas fa-times"></i>
    </button>
  `;
  
  container.appendChild(toast);
  
  // Auto remove after 5 seconds
  setTimeout(() => {
    if (toast.parentElement) toast.remove();
  }, 5000);
}


// ============================================
// UPLOAD HANDLERS (AI SCANNER)
// ============================================

function initUploadHandlers() {
  const browseBtn = document.getElementById('browseBtn');
  const cameraBtn = document.getElementById('cameraBtn');
  const fileInput = document.getElementById('fileInput');
  const cameraInput = document.getElementById('cameraInput');
  const uploadArea = document.getElementById('uploadArea');
  
  // Button click handlers
  browseBtn?.addEventListener('click', () => fileInput?.click());
  cameraBtn?.addEventListener('click', () => cameraInput?.click());
  
  // File input change handlers
  fileInput?.addEventListener('change', handleImageSelection);
  cameraInput?.addEventListener('change', handleImageSelection);
  
  // Drag and drop handlers
  uploadArea?.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = 'white';
    uploadArea.style.background = 'rgba(255,255,255,0.2)';
  });
  
  uploadArea?.addEventListener('dragleave', () => {
    uploadArea.style.borderColor = 'rgba(255,255,255,0.6)';
    uploadArea.style.background = 'rgba(255,255,255,0.1)';
  });
  
  uploadArea?.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = 'rgba(255,255,255,0.6)';
    uploadArea.style.background = 'rgba(255,255,255,0.1)';
    if (e.dataTransfer.files.length > 0) {
      handleImageSelection({ target: { files: e.dataTransfer.files } });
    }
  });
}

/**
 * Handle image selection - validate and prepare for scanning
 */
function handleImageSelection(event) {
  const file = event.target.files[0];
  if (!file) return;
  
  // Reset previous selection
  selectedImageFile = null;
  selectedImageBase64 = null;
  
  // Validate file type
  const validTypes = ['image/jpeg', 'image/png', 'image/jpg', 'image/webp'];
  if (!validTypes.includes(file.type)) {
    showToast('Invalid file type. Please upload JPG, PNG, or WEBP image.', 'error');
    event.target.value = '';
    return;
  }
  
  // Validate file size (max 5MB)
  const maxSize = 5 * 1024 * 1024; // 5MB in bytes
  if (file.size > maxSize) {
    showToast('File too large. Maximum size is 5MB.', 'error');
    event.target.value = '';
    return;
  }
  
  // Store file reference
  selectedImageFile = file;
  
  // Convert to base64
  const reader = new FileReader();
  reader.onload = function(e) {
    selectedImageBase64 = e.target.result;
    
    // Show preview
    showImagePreview(selectedImageBase64);
    
    showToast('Image ready! Click "Analyze with AI" to scan.', 'success');
  };
  
  reader.onerror = function() {
    showToast('Error reading file. Please try again.', 'error');
    selectedImageFile = null;
    selectedImageBase64 = null;
  };
  
  reader.readAsDataURL(file);
  
  // Reset file input for re-selection
  event.target.value = '';
}

/**
 * Show image preview after selection
 */
function showImagePreview(base64Data) {
  const previewContainer = document.getElementById('uploadPreviewContainer');
  const previewImage = document.getElementById('uploadPreviewImage');
  const scanBtn = document.getElementById('scanFoodBtn');
  
  if (previewImage) previewImage.src = base64Data;
  if (previewContainer) previewContainer.classList.add('active');
  if (scanBtn) scanBtn.classList.add('active');
}

/**
 * Remove preview image and reset selection
 */
function removePreviewImage() {
  const previewContainer = document.getElementById('uploadPreviewContainer');
  const previewImage = document.getElementById('uploadPreviewImage');
  const scanBtn = document.getElementById('scanFoodBtn');
  
  if (previewImage) previewImage.src = '';
  if (previewContainer) previewContainer.classList.remove('active');
  if (scanBtn) scanBtn.classList.remove('active');
  
  selectedImageFile = null;
  selectedImageBase64 = null;
  
  showToast('Image removed', 'info');
}


// ============================================
// AI FOOD SCANNER - GEMINI API
// ============================================

/**
 * Main function to scan food using Gemini AI
 */
async function scanFoodWithAI() {
  // Prevent duplicate calls
  if (isScanning) {
    showToast('Scan already in progress...', 'warning');
    return;
  }
  
  // Check if image is selected
  if (!selectedImageBase64) {
    showToast('Please select an image first', 'error');
    return;
  }
  
  // Check API key
  const apiKey = getApiKey();
  if (!apiKey) {
    showToast('Please add Gemini API Key in profile page', 'error');
    setTimeout(() => {
      window.location.href = 'profile.html';
    }, 1500);
    return;
  }
  
  // Set scanning state
  isScanning = true;
  showLoading(true);
  
  try {
    // Extract base64 data without prefix
    const base64Data = selectedImageBase64.split(',')[1];
    
    // Prepare the prompt
    const prompt = `Analyze this food image and return ONLY valid JSON with no additional text, explanation, or markdown.

If the image contains food, return:
{
  "food_name": "Name of the food item",
  "health_status": "Healthy" or "Moderate" or "Unhealthy",
  "calories": numeric_value,
  "protein": "Xg",
  "carbs": "Xg",
  "fat": "Xg",
  "health_benefits": ["benefit1", "benefit2", "benefit3"],
  "recommendation": "Brief recommendation about this food",
  "rating": number_between_1_and_5
}

If the image does NOT contain any food item, return:
{
  "food_name": "Unknown",
  "health_status": "No Food Found"
}

Return ONLY the JSON object. No markdown, no code blocks, no explanation.`;

    // Call Gemini API
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        contents: [{
          parts: [
            { text: prompt },
            {
              inline_data: {
                mime_type: selectedImageFile?.type || 'image/jpeg',
                data: base64Data
              }
            }
          ]
        }],
        generationConfig: {
          temperature: 0.1,
          topK: 32,
          topP: 1,
          maxOutputTokens: 1024
        }
      })
    });
    
    // Handle HTTP errors
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      
      if (response.status === 400) {
        throw new Error('Invalid request. Please try a different image.');
      } else if (response.status === 401 || response.status === 403) {
        throw new Error('Invalid API key. Please check your API key in profile.');
      } else if (response.status === 429) {
        throw new Error('API quota exceeded. Please try again later.');
      } else if (response.status === 500) {
        throw new Error('Server error. Please try again.');
      } else {
        throw new Error(`API Error: ${errorData.error?.message || 'Unknown error'}`);
      }
    }
    
    const data = await response.json();
    
    // Extract text from response
    const responseText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (!responseText) {
      throw new Error('Empty response from AI. Please try again.');
    }
    
    // Parse JSON from response
    let foodData;
    try {
      // Clean the response - remove markdown code blocks if present
      let cleanedText = responseText.trim();
      cleanedText = cleanedText.replace(/```json\s*/gi, '');
      cleanedText = cleanedText.replace(/```\s*/gi, '');
      cleanedText = cleanedText.trim();
      
      foodData = JSON.parse(cleanedText);
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError);
      console.error('Raw response:', responseText);
      throw new Error('AI response error. Try again.');
    }
    
    // Hide loading
    showLoading(false);
    isScanning = false;
    
    // Display result
    displayAIResult(foodData);
    
    // Save to history
    addToScanHistory({
      name: foodData.food_name,
      food_name: foodData.food_name,
      health_status: foodData.health_status,
      badge: getHealthBadge(foodData.health_status),
      calories: foodData.calories || 0,
      protein: parseInt(foodData.protein) || 0,
      carbs: parseInt(foodData.carbs) || 0,
      fat: parseInt(foodData.fat) || 0,
      rating: foodData.rating || 0,
      benefits: foodData.health_benefits || [],
      recommendation: foodData.recommendation || '',
      scannedAt: new Date().toISOString()
    });
    
    // Clear preview
    removePreviewImage();
    
  } catch (error) {
    console.error('Scan Error:', error);
    showLoading(false);
    isScanning = false;
    
    // Show error in result popup
    displayAIError(error.message);
  }
}

/**
 * Get health badge class from status
 */
function getHealthBadge(healthStatus) {
  const status = (healthStatus || '').toLowerCase();
  if (status === 'healthy') return 'healthy';
  if (status === 'moderate') return 'moderate';
  if (status === 'no food found') return 'unknown';
  return 'unhealthy';
}

/**
 * Show/Hide loading overlay
 */
function showLoading(show) {
  const overlay = document.getElementById('aiLoadingOverlay');
  const scanBtn = document.getElementById('scanFoodBtn');
  
  if (show) {
    overlay?.classList.add('active');
    if (scanBtn) scanBtn.disabled = true;
    document.body.style.overflow = 'hidden';
  } else {
    overlay?.classList.remove('active');
    if (scanBtn) scanBtn.disabled = false;
    document.body.style.overflow = '';
  }
}

/**
 * Display AI scan result in popup
 */
function displayAIResult(data) {
  const overlay = document.getElementById('aiResultOverlay');
  const header = document.getElementById('aiResultHeader');
  const icon = document.getElementById('aiResultIcon');
  const foodName = document.getElementById('aiResultFoodName');
  const badge = document.getElementById('aiResultBadge');
  const body = document.getElementById('aiResultBody');
  
  if (!overlay || !header || !body) {
    console.error('AI Result elements not found');
    return;
  }
  
  // Determine health status class
  let statusClass = 'healthy';
  let statusIcon = 'fa-check-circle';
  let recClass = 'good';
  let recIcon = 'fa-thumbs-up';
  
  const healthStatus = (data.health_status || '').toLowerCase();
  
  if (healthStatus === 'no food found' || data.food_name === 'Unknown') {
    statusClass = 'no-food';
    statusIcon = 'fa-question-circle';
    recClass = 'unknown';
    recIcon = 'fa-question';
  } else if (healthStatus === 'unhealthy') {
    statusClass = 'unhealthy';
    statusIcon = 'fa-times-circle';
    recClass = 'avoid';
    recIcon = 'fa-thumbs-down';
  } else if (healthStatus === 'moderate') {
    statusClass = 'moderate';
    statusIcon = 'fa-exclamation-circle';
    recClass = 'caution';
    recIcon = 'fa-hand-paper';
  }
  
  // Set header
  header.className = 'ai-result-header ' + statusClass;
  
  // Set icon (food emoji based on status)
  const foodEmojis = {
    healthy: '🥗',
    moderate: '🍕',
    unhealthy: '🍔',
    'no-food': '❓'
  };
  icon.textContent = foodEmojis[statusClass] || '🍽️';
  
  // Set food name
  foodName.textContent = data.food_name || 'Unknown Food';
  
  // Set badge
  badge.innerHTML = `<i class="fas ${statusIcon}"></i> ${data.health_status || 'Unknown'}`;
  
  // Build body content
  let bodyHTML = '';
  
  if (healthStatus === 'no food found' || data.food_name === 'Unknown') {
    // No food found - special message
    bodyHTML = `
      <div class="ai-no-food-message">
        <i class="fas fa-search"></i>
        <h3>No Food Item Found</h3>
        <p>The image doesn't appear to contain any recognizable food item. Please try uploading a clear photo of food.</p>
      </div>
      <div class="ai-result-actions">
        <button class="ai-scan-again-btn" onclick="closeAIResult(); document.getElementById('browseBtn').click();">
          <i class="fas fa-camera"></i> Scan Another
        </button>
        <button class="ai-close-btn" onclick="closeAIResult()">
          <i class="fas fa-times"></i> Close
        </button>
      </div>
    `;
  } else {
    // Food found - show nutrition
    const rating = Math.round(data.rating || 0);
    const starsFilled = '★'.repeat(Math.min(rating, 5));
    const starsEmpty = '☆'.repeat(Math.max(5 - rating, 0));
    
    // Nutrition section
    bodyHTML = `
      <div class="ai-result-section">
        <h3 class="ai-result-section-title">
          <i class="fas fa-fire"></i> Nutrition Facts
        </h3>
        <div class="ai-nutrition-grid">
          <div class="ai-nutrition-item">
            <i class="fas fa-fire"></i>
            <h4>${data.calories || 0}</h4>
            <p>Calories</p>
          </div>
          <div class="ai-nutrition-item">
            <i class="fas fa-drumstick-bite"></i>
            <h4>${data.protein || '0g'}</h4>
            <p>Protein</p>
          </div>
          <div class="ai-nutrition-item">
            <i class="fas fa-bread-slice"></i>
            <h4>${data.carbs || '0g'}</h4>
            <p>Carbs</p>
          </div>
          <div class="ai-nutrition-item">
            <i class="fas fa-cheese"></i>
            <h4>${data.fat || '0g'}</h4>
            <p>Fat</p>
          </div>
        </div>
      </div>
    `;
    
    // Benefits section (if available)
    if (data.health_benefits && data.health_benefits.length > 0) {
      bodyHTML += `
        <div class="ai-result-section">
          <h3 class="ai-result-section-title">
            <i class="fas fa-lightbulb"></i> Health Benefits
          </h3>
          <ul class="ai-benefits-list">
            ${data.health_benefits.map(benefit => `
              <li>
                <i class="fas fa-check-circle"></i>
                <span>${benefit}</span>
              </li>
            `).join('')}
          </ul>
        </div>
      `;
    }
    
    // Recommendation section
    bodyHTML += `
      <div class="ai-result-section">
        <h3 class="ai-result-section-title">
          <i class="fas fa-clipboard-check"></i> Recommendation
        </h3>
        <div class="ai-recommendation-box ${recClass}">
          <i class="fas ${recIcon}"></i>
          <p>${data.recommendation || 'No specific recommendation available.'}</p>
        </div>
        <div class="ai-rating-stars">
          <span class="star-filled">${starsFilled}</span><span class="star-empty">${starsEmpty}</span>
        </div>
      </div>
    `;
    
    // Action buttons
    bodyHTML += `
      <div class="ai-result-actions">
        <button class="ai-scan-again-btn" onclick="closeAIResult(); document.getElementById('browseBtn').click();">
          <i class="fas fa-camera"></i> Scan Another
        </button>
        <button class="ai-close-btn" onclick="closeAIResult()">
          <i class="fas fa-times"></i> Close
        </button>
      </div>
    `;
  }
  
  body.innerHTML = bodyHTML;
  
  // Show overlay
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
  
  // Trigger confetti for healthy foods
  if (statusClass === 'healthy' && typeof confetti !== 'undefined') {
    setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#10B981', '#34D399', '#6EE7B7', '#A7F3D0']
      });
    }, 300);
  }
}

/**
 * Display AI error in popup
 */
function displayAIError(errorMessage) {
  const overlay = document.getElementById('aiResultOverlay');
  const header = document.getElementById('aiResultHeader');
  const icon = document.getElementById('aiResultIcon');
  const foodName = document.getElementById('aiResultFoodName');
  const badge = document.getElementById('aiResultBadge');
  const body = document.getElementById('aiResultBody');
  
  if (!overlay || !header || !body) return;
  
  // Set error styling
  header.className = 'ai-result-header unhealthy';
  icon.textContent = '⚠️';
  foodName.textContent = 'Scan Error';
  badge.innerHTML = '<i class="fas fa-times-circle"></i> Error';
  
  // Error body content
  body.innerHTML = `
    <div class="ai-error-box">
      <i class="fas fa-exclamation-triangle"></i>
      <h4>Something went wrong</h4>
      <p>${errorMessage}</p>
      <button class="ai-retry-btn" onclick="closeAIResult(); scanFoodWithAI();">
        <i class="fas fa-redo"></i> Try Again
      </button>
    </div>
    <div class="ai-result-actions">
      <button class="ai-scan-again-btn" onclick="closeAIResult(); document.getElementById('browseBtn').click();">
        <i class="fas fa-camera"></i> Choose Different Image
      </button>
      <button class="ai-close-btn" onclick="closeAIResult()">
        <i class="fas fa-times"></i> Close
      </button>
    </div>
  `;
  
  // Show overlay
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

/**
 * Close AI result popup
 */
function closeAIResult() {
  const overlay = document.getElementById('aiResultOverlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}


// ============================================
// SCAN HISTORY & FIREBASE
// ============================================

/**
 * Add food scan to history
 */
function addToScanHistory(foodData) {
  const scan = {
    ...foodData,
    date: new Date().toISOString(),
    timestamp: Date.now()
  };
  
  scanHistory.unshift(scan);
  if (scanHistory.length > 50) scanHistory = scanHistory.slice(0, 50);
  
  localStorage.setItem('scanHistory', JSON.stringify(scanHistory));
  
  // Try to save to Firebase if available
  saveToFirebase(scan);
}

/**
 * Save scan to Firebase (optional - safe fail)
 */
function saveToFirebase(scanData) {
  try {
    // Check if Firebase is initialized
    if (typeof firebase !== 'undefined' && firebase.firestore) {
      const db = firebase.firestore();
      db.collection('scanHistory').add({
        food_name: scanData.food_name || scanData.name,
        health_status: scanData.health_status || scanData.badge,
        rating: scanData.rating || 0,
        timestamp: firebase.firestore.FieldValue.serverTimestamp()
      }).then(() => {
        console.log('✅ Scan saved to Firebase');
      }).catch(err => {
        console.warn('Firebase save failed:', err);
      });
    }
  } catch (e) {
    // Firebase not initialized - skip silently
    console.log('Firebase not available - skipping cloud save');
  }
}


// ============================================
// CAROUSEL & CATEGORY LOADING
// ============================================

function loadCarouselData() {
  const line1 = document.getElementById('carouselLine1');
  const line2 = document.getElementById('carouselLine2');
  
  if (!line1 || !line2 || !window.foodDatabase) return;
  
  line1.innerHTML = '';
  line2.innerHTML = '';
  
  // Duplicate for infinite scroll effect
  window.foodDatabase.carousel1.forEach(food => {
    line1.innerHTML += createFoodCardHTML(food);
  });
  window.foodDatabase.carousel1.forEach(food => {
    line1.innerHTML += createFoodCardHTML(food);
  });
  
  window.foodDatabase.carousel2.forEach(food => {
    line2.innerHTML += createFoodCardHTML(food);
  });
  window.foodDatabase.carousel2.forEach(food => {
    line2.innerHTML += createFoodCardHTML(food);
  });
}

function loadCategoryData() {
  const foodsContainer = document.getElementById('foodsCategory');
  const fruitsContainer = document.getElementById('fruitsCategory');
  const hygieneContainer = document.getElementById('hygieneCategory');
  
  if (!foodsContainer || !fruitsContainer || !hygieneContainer || !window.foodDatabase) return;
  
  foodsContainer.innerHTML = '';
  fruitsContainer.innerHTML = '';
  hygieneContainer.innerHTML = '';
  
  [...window.foodDatabase.foods, ...window.foodDatabase.foods].forEach(food => {
    foodsContainer.innerHTML += createCategoryCardHTML(food);
  });
  
  [...window.foodDatabase.fruits, ...window.foodDatabase.fruits].forEach(food => {
    fruitsContainer.innerHTML += createCategoryCardHTML(food);
  });
  
  [...window.foodDatabase.hygiene, ...window.foodDatabase.hygiene].forEach(food => {
    hygieneContainer.innerHTML += createCategoryCardHTML(food);
  });
}

function createFoodCardHTML(food) {
  const badgeClass = food.badge === 'healthy' ? 'badge-healthy' : 
                     food.badge === 'moderate' ? 'badge-moderate' : 'badge-unhealthy';
  const badgeText = food.badge === 'healthy' ? '✓ Healthy' : 
                    food.badge === 'moderate' ? '⚠ Moderate' : '✗ Unhealthy';
  
  return `
    <div class="food-card" onclick='openFoodPopup(${JSON.stringify(food).replace(/'/g, "&apos;")})'>
      <img src="${food.image}" alt="${food.name}" class="food-card-image" loading="lazy">
      <h4 class="food-card-name">${food.name}</h4>
      <span class="food-card-badge ${badgeClass}">${badgeText}</span>
      <div class="food-card-rating">
        <span class="stars">${'★'.repeat(Math.floor(food.rating))}${'☆'.repeat(5 - Math.floor(food.rating))}</span>
        <span>${food.rating}</span>
      </div>
    </div>
  `;
}

function createCategoryCardHTML(food) {
  const badgeClass = food.badge === 'healthy' ? 'badge-healthy' : 
                     food.badge === 'moderate' ? 'badge-moderate' : 'badge-unhealthy';
  const badgeText = food.badge === 'healthy' ? 'Healthy' : 
                    food.badge === 'moderate' ? 'Moderate' : 'Limit';
  
  return `
    <div class="category-card" onclick='openFoodPopup(${JSON.stringify(food).replace(/'/g, "&apos;")})'>
      <img src="${food.image}" alt="${food.name}" class="category-card-image" loading="lazy">
      <h5 class="category-card-name">${food.name}</h5>
      <div class="category-card-rating">${'★'.repeat(Math.floor(food.rating))}</div>
      <span class="category-card-badge ${badgeClass}">${badgeText}</span>
    </div>
  `;
}


// ============================================
// FOOD POPUP (For Carousel/Category Items)
// ============================================

function initPopupEventListeners() {
  // Close popup on overlay click
  document.getElementById('foodPopupOverlay')?.addEventListener('click', function(e) {
    if (e.target === this) closePopup();
  });
  
  // Close AI result on overlay click
  document.getElementById('aiResultOverlay')?.addEventListener('click', function(e) {
    if (e.target === this) closeAIResult();
  });
}

function openFoodPopup(foodData) {
  currentFoodData = foodData;
  
  document.getElementById('popupFoodImage').src = foodData.image;
  document.getElementById('popupFoodName').textContent = foodData.name;
  
  const badge = document.getElementById('popupHealthBadge');
  badge.className = 'popup-health-badge';
  
  if (foodData.badge === 'healthy') {
    badge.classList.add('healthy');
    badge.innerHTML = '<i class="fas fa-check-circle"></i> Healthy';
  } else if (foodData.badge === 'moderate') {
    badge.classList.add('moderate');
    badge.innerHTML = '<i class="fas fa-exclamation-circle"></i> Moderate';
  } else {
    badge.classList.add('unhealthy');
    badge.innerHTML = '<i class="fas fa-times-circle"></i> Unhealthy';
  }
  
  const nutritionGrid = document.getElementById('nutritionGrid');
  nutritionGrid.innerHTML = `
    <div class="nutrition-item">
      <i class="fas fa-fire"></i>
      <h4>${foodData.calories}</h4>
      <p>Calories</p>
    </div>
    <div class="nutrition-item">
      <i class="fas fa-drumstick-bite"></i>
      <h4>${foodData.protein}g</h4>
      <p>Protein</p>
    </div>
    <div class="nutrition-item">
      <i class="fas fa-bread-slice"></i>
      <h4>${foodData.carbs}g</h4>
      <p>Carbs</p>
    </div>
    <div class="nutrition-item">
      <i class="fas fa-cheese"></i>
      <h4>${foodData.fat}g</h4>
      <p>Fat</p>
    </div>
  `;
  
  const benefitsList = document.getElementById('healthBenefits');
  benefitsList.innerHTML = '';
  if (foodData.benefits && foodData.benefits.length > 0) {
    foodData.benefits.forEach(benefit => {
      benefitsList.innerHTML += `<li><i class="fas fa-check-circle"></i><span>${benefit}</span></li>`;
    });
  }
  
  const warningsList = document.getElementById('healthWarnings');
  const warningsSection = document.getElementById('warningsSection');
  
  if (foodData.warnings && foodData.warnings.length > 0) {
    warningsSection.style.display = 'block';
    warningsList.innerHTML = '';
    foodData.warnings.forEach(warning => {
      warningsList.innerHTML += `<li><i class="fas fa-exclamation-triangle"></i><span>${warning}</span></li>`;
    });
  } else {
    warningsSection.style.display = 'none';
  }
  
  const recBox = document.getElementById('recommendationBox');
  recBox.className = 'recommendation-box';
  
  if (foodData.badge === 'healthy') {
    recBox.classList.add('good');
    recBox.innerHTML = `<i class="fas fa-thumbs-up"></i><h4>Great Choice!</h4><p>${foodData.description || 'This food is excellent for your health.'}</p>`;
  } else if (foodData.badge === 'moderate') {
    recBox.classList.add('caution');
    recBox.innerHTML = `<i class="fas fa-hand-paper"></i><h4>Eat in Moderation</h4><p>${foodData.description || 'Okay occasionally but control portions.'}</p>`;
  } else {
    recBox.classList.add('avoid');
    recBox.innerHTML = `<i class="fas fa-thumbs-down"></i><h4>Limit Consumption</h4><p>${foodData.description || 'Should be limited for better health.'}</p>`;
  }
  
  document.getElementById('foodPopupOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
  
  addToScanHistory(foodData);
}

function closePopup() {
  document.getElementById('foodPopupOverlay')?.classList.remove('active');
  document.body.style.overflow = '';
}

function minimizePopup() {
  closePopup();
  showToast('Food details saved!', 'success');
}


// ============================================
// USER TYPE SELECTION
// ============================================

function initUserTypeSelection() {
  const cards = document.querySelectorAll('.user-type-card');
  
  cards.forEach(card => {
    card.addEventListener('click', function(e) {
      if (e.target.closest('.change-type-btn')) return;
      
      cards.forEach(c => {
        c.classList.remove('selected');
        c.classList.remove('hidden');
      });
      
      this.classList.add('selected');
      
      cards.forEach(c => {
        if (c !== this) c.classList.add('hidden');
      });
      
      const userType = this.dataset.type;
      showToast(`${this.querySelector('h4').textContent} profile selected!`, 'success');
      
      // Update profile info
      updateProfileInfo(userType);
      
      // Update nutrition dashboard with new goal
      setTimeout(() => {
        updateNutritionDashboard();
      }, 100);
    });
  });
}

function resetUserType(event) {
  event.stopPropagation();
  document.querySelectorAll('.user-type-card').forEach(c => {
    c.classList.remove('selected', 'hidden');
  });
  showToast('Profile reset!', 'info');
  updateProfileInfo('default');
  updateNutritionDashboard();
}

function getCurrentUserType() {
  const selectedCard = document.querySelector('.user-type-card.selected');
  return selectedCard ? selectedCard.dataset.type : 'regular';
}

function getDailyGoal() {
  return dailyGoals[getCurrentUserType()];
}


// ============================================
// PROFILE INFO SECTION
// ============================================

function initProfileInfo() {
  updateProfileInfo('default');
}

function updateProfileInfo(type) {
  const infoText = document.getElementById('profileInfoText');
  const infoList = document.getElementById('profileInfoList');
  const data = profileInfoData[type] || profileInfoData.default;
  
  const infoSection = document.getElementById('profileInfoSection');
  if (!infoSection) return;
  
  infoSection.classList.add('updating');
  
  setTimeout(() => {
    if (data.list.length > 0) {
      if (infoText) infoText.style.display = 'none';
      if (infoList) {
        infoList.style.display = 'grid';
        infoList.innerHTML = data.list.map(item => `
          <li>
            <i class="fas ${item.icon}"></i>
            <span>${item.text}</span>
          </li>
        `).join('');
      }
    } else {
      if (infoText) {
        infoText.style.display = 'block';
        infoText.textContent = data.text;
      }
      if (infoList) infoList.style.display = 'none';
    }
    
    infoSection.classList.remove('updating');
    infoSection.classList.add('updated');
    setTimeout(() => infoSection.classList.remove('updated'), 300);
  }, 150);
}


// ============================================
// TODAY'S FOOD PLAN
// ============================================

function initTodayFoodPlan() {
  todayPlan = JSON.parse(localStorage.getItem('todayPlan')) || [];
  consumedMeals = JSON.parse(localStorage.getItem('consumedMeals')) || [];
  
  // Reset consumed meals if new day
  const lastDate = localStorage.getItem('foodPlanDate');
  const today = new Date().toDateString();
  
  if (lastDate !== today) {
    consumedMeals = [];
    localStorage.setItem('consumedMeals', JSON.stringify(consumedMeals));
    localStorage.setItem('foodPlanDate', today);
  }
  
  renderTodayPlan();
  updateNutritionDashboard();
  
  console.log('✅ Today\'s Food Plan Initialized!');
}

function toggleFoodSelection() {
  const selectionArea = document.getElementById('inlineFoodSelection');
  const addBtn = document.getElementById('addMealBtn');
  const addIcon = document.getElementById('addMealIcon');
  const addText = document.getElementById('addMealText');
  
  isFoodSelectionOpen = !isFoodSelectionOpen;
  
  if (isFoodSelectionOpen) {
    selectionArea?.classList.add('expanded');
    addBtn?.classList.add('active');
    if (addIcon) addIcon.className = 'fas fa-times-circle';
    if (addText) addText.textContent = 'Close Selection';
    renderFoodItems();
    const searchInput = document.getElementById('inlineSearchInput');
    if (searchInput) searchInput.value = '';
    currentSearchQuery = '';
  } else {
    selectionArea?.classList.remove('expanded');
    addBtn?.classList.remove('active');
    if (addIcon) addIcon.className = 'fas fa-plus-circle';
    if (addText) addText.textContent = 'Add New Meal';
  }
}

function setFoodFilter(category) {
  currentFilter = category;
  
  // Update active button
  document.querySelectorAll('.inline-filter-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.category === category) {
      btn.classList.add('active');
    }
  });
  
  renderFoodItems();
}

function filterFoodList() {
  const searchInput = document.getElementById('inlineSearchInput');
  currentSearchQuery = searchInput ? searchInput.value.toLowerCase() : '';
  renderFoodItems();
}

function renderFoodItems() {
  const container = document.getElementById('inlineFoodList');
  if (!container) return;
  
  // Check if foodListData exists
  if (typeof window.foodListData === 'undefined') {
    container.innerHTML = `
      <div class="no-food-results">
        <i class="fas fa-database"></i>
        <p>Food database not loaded</p>
      </div>
    `;
    return;
  }
  
  let allFoods = [];
  
  // Get foods based on filter
  if (currentFilter === 'all') {
    allFoods = window.foodListData.getAllFoodsArray();
  } else {
    allFoods = window.foodListData.getFoodsByCategory(currentFilter).map(food => ({
      ...food,
      category: currentFilter
    }));
  }
  
  // Apply search filter
  if (currentSearchQuery) {
    allFoods = allFoods.filter(food => 
      food.name.toLowerCase().includes(currentSearchQuery)
    );
  }
  
  // Check if empty
  if (allFoods.length === 0) {
    container.innerHTML = `
      <div class="no-food-results">
        <i class="fas fa-search"></i>
        <p>No food items found</p>
      </div>
    `;
    return;
  }
  
  // Render food items
  container.innerHTML = allFoods.map(food => {
    const isAdded = todayPlan.some(item => item.id === food.id);
    return `
      <div class="inline-food-item ${isAdded ? 'added' : ''}" onclick="addFoodToPlan('${food.id}')">
        <div class="inline-food-icon">${food.icon}</div>
        <div class="inline-food-info">
          <div class="inline-food-name">${food.name}</div>
          <div class="inline-food-meta">
            <span><i class="fas fa-fire"></i> ${food.calories} cal</span>
            <span><i class="fas fa-drumstick-bite"></i> ${food.protein}g</span>
          </div>
        </div>
        <button class="inline-add-btn ${isAdded ? 'added' : ''}">
          <i class="fas ${isAdded ? 'fa-check' : 'fa-plus'}"></i>
        </button>
      </div>
    `;
  }).join('');
}

function addFoodToPlan(foodId) {
  // Check for duplicates
  if (todayPlan.some(item => item.id === foodId)) {
    showToast('Already added to plan!', 'warning');
    return;
  }
  
  // Check if foodListData exists
  if (typeof window.foodListData === 'undefined') {
    showToast('Food database not available', 'error');
    return;
  }
  
  // Find food from database
  const food = window.foodListData.getFoodById(foodId);
  if (!food) {
    showToast('Food not found!', 'error');
    return;
  }
  
  // Add to today's plan
  todayPlan.push({
    ...food,
    addedAt: Date.now(),
    consumed: false
  });
  
  // Save to localStorage
  localStorage.setItem('todayPlan', JSON.stringify(todayPlan));
  
  // Update UI
  renderTodayPlan();
  renderFoodItems();
  updateNutritionDashboard();
  
  showToast(`${food.name} added to plan!`, 'success');
}

function renderTodayPlan() {
  const mealList = document.getElementById('mealList');
  if (!mealList) return;
  
  if (todayPlan.length === 0) {
    mealList.innerHTML = '<p class="no-meals-msg" id="noMealsMsg">No meals added yet!</p>';
    return;
  }
  
  mealList.innerHTML = todayPlan.map((meal, index) => {
    const isConsumed = consumedMeals.some(item => item.id === meal.id);
    const badgeClass = meal.badge || 'healthy';
    
    return `
      <div class="meal-item ${isConsumed ? 'consumed' : ''}" data-id="${meal.id}">
        <div class="meal-checkbox" onclick="toggleMealConsumption('${meal.id}')">
          ${isConsumed ? '<i class="fas fa-check"></i>' : ''}
        </div>
        <span class="meal-icon">${meal.icon}</span>
        <div class="meal-details">
          <div class="meal-name">${meal.name}</div>
          <div class="meal-nutrition">
            <span>${meal.calories} cal</span>
            <span>${meal.protein}g protein</span>
          </div>
        </div>
        <span class="meal-badge ${badgeClass}">${badgeClass}</span>
        <button class="meal-delete" onclick="removeMealFromPlan('${meal.id}')">
          <i class="fas fa-trash"></i>
        </button>
      </div>
    `;
  }).join('');
}

function toggleMealConsumption(foodId) {
  const isConsumed = consumedMeals.some(item => item.id === foodId);
  
  if (isConsumed) {
    consumedMeals = consumedMeals.filter(item => item.id !== foodId);
  } else {
    const meal = todayPlan.find(item => item.id === foodId);
    if (meal) {
      consumedMeals.push({...meal, consumedAt: Date.now()});
    }
  }
  
  localStorage.setItem('consumedMeals', JSON.stringify(consumedMeals));
  
  renderTodayPlan();
  updateNutritionDashboard();
}

function removeMealFromPlan(foodId) {
  const meal = todayPlan.find(item => item.id === foodId);
  
  todayPlan = todayPlan.filter(item => item.id !== foodId);
  consumedMeals = consumedMeals.filter(item => item.id !== foodId);
  
  localStorage.setItem('todayPlan', JSON.stringify(todayPlan));
  localStorage.setItem('consumedMeals', JSON.stringify(consumedMeals));
  
  renderTodayPlan();
  renderFoodItems();
  updateNutritionDashboard();
  
  showToast(`${meal?.name || 'Meal'} removed!`, 'warning');
}

function updateNutritionDashboard() {
  const totals = consumedMeals.reduce((acc, meal) => {
    acc.calories += meal.calories || 0;
    acc.protein += meal.protein || 0;
    acc.carbs += meal.carbs || 0;
    acc.fat += meal.fat || 0;
    acc.fiber += meal.fiber || 0;
    return acc;
  }, { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 });
  
  // Update calorie summary cards
  const dailyCalories = document.getElementById('dailyCalories');
  const dailyProtein = document.getElementById('dailyProtein');
  const dailyCarbs = document.getElementById('dailyCarbs');
  
  if (dailyCalories) dailyCalories.textContent = totals.calories;
  if (dailyProtein) dailyProtein.textContent = totals.protein + 'g';
  if (dailyCarbs) dailyCarbs.textContent = totals.carbs + 'g';
  
  // Update dashboard stats
  const totalCaloriesDash = document.getElementById('totalCaloriesDash');
  const totalProtein = document.getElementById('totalProtein');
  const totalItems = document.getElementById('totalItems');
  
  if (totalCaloriesDash) totalCaloriesDash.textContent = totals.calories;
  if (totalProtein) totalProtein.textContent = totals.protein + 'g';
  if (totalItems) totalItems.textContent = todayPlan.length;
  
  // Update progress bar
  const dailyGoal = getDailyGoal();
  const progress = Math.min((totals.calories / dailyGoal) * 100, 100);
  
  const progressFill = document.getElementById('progressFill');
  const progressText = document.getElementById('progressText');
  
  if (progressFill) {
    progressFill.style.width = progress + '%';
    
    if (progress >= 100) {
      progressFill.style.background = 'var(--gradient-fire)';
    } else if (progress >= 80) {
      progressFill.style.background = 'var(--gradient-sunset)';
    } else {
      progressFill.style.background = 'var(--gradient-rainbow)';
      progressFill.style.backgroundSize = '200% 100%';
    }
  }
  
  if (progressText) progressText.textContent = Math.round(progress) + '%';
}


// ============================================
// VIEW SELECTOR & CHART
// ============================================

function initViewSelector() {
  document.querySelectorAll('.view-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      showToast(`${this.textContent} view selected`, 'info');
    });
  });
}

function initWeeklyChart() {
  const ctx = document.getElementById('weeklyChart')?.getContext('2d');
  if (!ctx) return;
  
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Calories',
        data: [1800, 2100, 1950, 2200, 1850, 2400, 1900],
        borderColor: '#FF6B35',
        backgroundColor: 'rgba(255, 107, 53, 0.1)',
        tension: 0.4,
        fill: true
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: false, grid: { color: 'rgba(0,0,0,0.05)' } },
        x: { grid: { display: false } }
      }
    }
  });
}


// ============================================
// FADE IN ANIMATION
// ============================================

function initFadeInAnimation() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  }, { threshold: 0.1 });
  
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}


// ============================================
// EXPOSE FUNCTIONS GLOBALLY
// ============================================

// Make functions available globally for onclick handlers
window.scanFoodWithAI = scanFoodWithAI;
window.closeAIResult = closeAIResult;
window.removePreviewImage = removePreviewImage;
window.openFoodPopup = openFoodPopup;
window.closePopup = closePopup;
window.minimizePopup = minimizePopup;
window.resetUserType = resetUserType;
window.toggleFoodSelection = toggleFoodSelection;
window.setFoodFilter = setFoodFilter;
window.filterFoodList = filterFoodList;
window.addFoodToPlan = addFoodToPlan;
window.toggleMealConsumption = toggleMealConsumption;
window.removeMealFromPlan = removeMealFromPlan;
window.showToast = showToast;