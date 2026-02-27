# S2A Food Scanner

An AI-powered food analysis and nutrition tracking web application that helps users analyze food images and get detailed nutritional information using Google's Gemini AI.

## Features

- **AI-Powered Food Analysis**: Uses Google Gemini AI to analyze food images and provide detailed nutritional information
- **User Authentication**: Secure login with Google OAuth and email/password authentication via Firebase
- **Nutrition Tracking**: Track calories, macronutrients, and micronutrients
- **Scan History**: View and manage your food scanning history
- **Profile Management**: Set dietary preferences, goals, and personal information
- **Data Export**: Export your nutrition data as CSV or JSON
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Project Structure

```
S2A-Food-Scanner/
├── index.html          # Main landing page and home after login
├── login.html          # Login page with Google OAuth
├── profile.html        # User profile, settings, and history
├── assets/
│   ├── css/
│   │   └── style.css   # Main stylesheet with modern UI
│   ├── js/
│   │   ├── firebase.js     # Firebase configuration and authentication
│   │   ├── gemini.js       # Gemini API integration for food analysis
│   │   └── main.js         # Main application logic and UI interactions
│   └── images/         # Logos, icons, and other images
└── README.md
```

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Authentication**: Firebase Authentication
- **Database**: Firebase Firestore
- **Storage**: Firebase Storage
- **AI/ML**: Google Gemini API
- **Styling**: Custom CSS with modern design patterns
- **Icons**: Font Awesome

## Setup Instructions

### Prerequisites

1. A Google Cloud Platform account with Gemini API access
2. A Firebase project with Authentication, Firestore, and Storage enabled
3. Basic knowledge of web development

### 1. Firebase Setup

1. Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
2. Enable Authentication:
   - Go to Authentication → Sign-in method
   - Enable Email/Password and Google providers
3. Set up Firestore Database:
   - Go to Firestore Database → Create database
   - Choose test mode for development
4. Set up Storage:
   - Go to Storage → Get started
   - Follow the setup wizard

### 2. Get Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the API key for later use

### 3. Configure the Application

1. Open `assets/js/firebase.js`
2. Replace the placeholder values with your Firebase configuration:
   ```javascript
   const firebaseConfig = {
       apiKey: "YOUR_API_KEY",
       authDomain: "YOUR_AUTH_DOMAIN",
       projectId: "YOUR_PROJECT_ID",
       storageBucket: "YOUR_STORAGE_BUCKET",
       messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
       appId: "YOUR_APP_ID"
   };
   ```

3. Add Firebase SDK to your HTML files (add before closing body tag):
   ```html
   <!-- Firebase SDK -->
   <script src="https://www.gstatic.com/firebasejs/9.6.1/firebase-app-compat.js"></script>
   <script src="https://www.gstatic.com/firebasejs/9.6.1/firebase-auth-compat.js"></script>
   <script src="https://www.gstatic.com/firebasejs/9.6.1/firebase-firestore-compat.js"></script>
   <script src="https://www.gstatic.com/firebasejs/9.6.1/firebase-storage-compat.js"></script>
   ```

### 4. Run the Application

1. Open `index.html` in your web browser, or
2. Use a local server for better development experience:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   
   # Using PHP
   php -S localhost:8000
   ```

## Usage

### 1. Login
- Visit the application and click "Continue with Google" or use email/password
- First-time users will be prompted to set up their profile

### 2. Scan Food
- Click "Scan Now" or drag and drop a food image
- The AI will analyze the image and provide nutritional information
- Results include calories, macronutrients, health benefits, and allergens

### 3. Track History
- View all your previous scans in the profile section
- Filter by food category or search for specific items
- Export data for further analysis

### 4. Set Goals
- Configure daily nutrition goals in your profile
- Track your progress over time
- Get personalized recommendations

## API Integration

### Gemini API
The application uses the Gemini Pro Vision API for image analysis. The API returns structured JSON data including:
- Food identification
- Nutritional information
- Health benefits
- Potential allergens
- Confidence scores

### Firebase Services
- **Authentication**: User management and OAuth
- **Firestore**: Storing scan results and user data
- **Storage**: Image uploads and retrieval

## Security Considerations

- API keys are stored in localStorage (consider server-side implementation for production)
- Firebase security rules should be configured for production use
- Input validation and sanitization for all user inputs
- HTTPS should be used in production

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Troubleshooting

### Common Issues

1. **Firebase Configuration Error**
   - Ensure all Firebase config values are correctly entered
   - Check that Firebase services are enabled in your project

2. **Gemini API Error**
   - Verify your API key is valid and has sufficient quota
   - Check that the Gemini API is enabled in your Google Cloud project

3. **Image Upload Issues**
   - Ensure Firebase Storage rules allow uploads
   - Check file size limits and supported formats

4. **Authentication Problems**
   - Verify OAuth configuration in Firebase
   - Check that redirect URLs are properly configured

### Debug Mode

Enable debug mode by adding `?debug=true` to the URL to see additional console logs.

## Future Enhancements

- [ ] Meal planning features
- [ ] Recipe suggestions based on scanned ingredients
- [ ] Integration with fitness trackers
- [ ] Multi-language support
- [ ] Offline functionality
- [ ] Mobile app version
- [ ] Advanced analytics dashboard
- [ ] Social features for sharing meals

## Support

For support and questions:
- Create an issue in the GitHub repository
- Check the troubleshooting section above
- Review the API documentation for Firebase and Gemini

---

**Note**: This is a demonstration application. For production use, implement proper security measures, error handling, and consider a backend server for API key management.
