// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-analytics.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore, collection, doc, setDoc, getDoc, addDoc, query, orderBy, limit, getDocs, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDwA5cuMOLHRgH5bpPOfdoBCrK7PlO4cbw",
  authDomain: "s2a-food-scanner.firebaseapp.com",
  projectId: "s2a-food-scanner",
  storageBucket: "s2a-food-scanner.firebasestorage.app",
  messagingSenderId: "69985378331",
  appId: "1:69985378331:web:d4d8b019875388718858be",
  measurementId: "G-TPFD8SLHL7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// For development - allow localhost
if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
  auth.settings.appVerificationDisabledForTesting = true;
}

    // Google Sign In
const googleSignIn = async () => {
    try {
        console.log('Initiating Google Sign In...');
        const provider = new GoogleAuthProvider();
        // Add scopes for better user data
        provider.addScope('email');
        provider.addScope('profile');
        
        const result = await signInWithPopup(auth, provider);
        console.log('Google Sign In successful:', result);
        
        // Save user data to Firestore
        const userData = {
            displayName: result.user.displayName,
            email: result.user.email,
            photoURL: result.user.photoURL,
            uid: result.user.uid,
            lastLogin: new Date().toISOString()
        };
        
        await saveUserData(result.user.uid, userData);
        console.log('User data saved to Firestore');
        
        return result;
    } catch (error) {
        console.error('Google Sign In error:', error);
        throw error;
    }
};

// Email/Password Sign In
const emailSignIn = (email, password) => {
    return signInWithEmailAndPassword(auth, email, password);
};

// Email/Password Sign Up
const emailSignUp = (email, password) => {
    return createUserWithEmailAndPassword(auth, email, password);
};

// Sign Out
const signOutUser = () => {
    return signOut(auth);
};

// Save user data to Firestore
const saveUserData = async (userId, userData) => {
    try {
        await setDoc(doc(db, 'users', userId), userData, { merge: true });
        return true;
    } catch (error) {
        console.error('Error saving user data:', error);
        return false;
    }
};

// Get user data from Firestore
const getUserData = async (userId) => {
    try {
        const docRef = doc(db, 'users', userId);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data();
        }
        return null;
    } catch (error) {
        console.error('Error getting user data:', error);
        return null;
    }
};

// Save scan result to Firestore
const saveScanResult = async (userId, scanData) => {
    try {
        const scansCollection = collection(db, 'users', userId, 'scans');
        const docRef = await addDoc(scansCollection, {
            ...scanData,
            timestamp: serverTimestamp()
        });
        return docRef.id;
    } catch (error) {
        console.error('Error saving scan result:', error);
        return null;
    }
};

// Get scan history from Firestore
const getScanHistory = async (userId, limitCount = 20) => {
    try {
        const scansCollection = collection(db, 'users', userId, 'scans');
        const q = query(scansCollection, orderBy('timestamp', 'desc'), limit(limitCount));
        const querySnapshot = await getDocs(q);
        
        return querySnapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
            timestamp: doc.data().timestamp?.toDate() || new Date()
        }));
    } catch (error) {
        console.error('Error getting scan history:', error);
        return [];
    }
};

// Upload image to Firebase Storage
const uploadImage = async (userId, file) => {
    try {
        const storageRef = ref(storage, `scans/${userId}/${Date.now()}_${file.name}`);
        const snapshot = await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(snapshot.ref);
        return downloadURL;
    } catch (error) {
        console.error('Error uploading image:', error);
        return null;
    }
};

// Auth state observer
onAuthStateChanged(auth, (user) => {
    console.log('Auth state changed:', user ? 'User logged in' : 'User logged out');
    
    if (user) {
        console.log('User is signed in:', user.uid);
        console.log('User display name:', user.displayName);
        console.log('User email:', user.email);
        
        // Set localStorage for authentication
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", user.email);
        localStorage.setItem("userName", user.displayName);
        
        // Update UI for logged in user
        updateUIForLoggedInUser(user);
        
        // If on login page, redirect to home
        if (window.location.pathname.includes('login.html')) {
            console.log('Redirecting to home page...');
            window.location.href = 'index.html';
        }
    } else {
        console.log('User is signed out');
        
        // Clear localStorage
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("userEmail");
        localStorage.removeItem("userName");
        
        // Update UI for logged out user
        updateUIForLoggedOutUser();
    }
});

// Update UI for logged in user
const updateUIForLoggedInUser = (user) => {
    // Hide login elements
    const loginElements = document.querySelectorAll('.login-only');
    loginElements.forEach(el => el.style.display = 'none');
    
    // Show logged in elements
    const loggedInElements = document.querySelectorAll('.logged-in-only');
    loggedInElements.forEach(el => el.style.display = 'block');
    
    // Update user info
    const userNameElements = document.querySelectorAll('#userName');
    userNameElements.forEach(el => {
        if (el) el.textContent = user.displayName || 'User';
    });
    
    const userEmailElements = document.querySelectorAll('#userEmail');
    userEmailElements.forEach(el => {
        if (el) el.textContent = user.email;
    });
};

// Update UI for logged out user
const updateUIForLoggedOutUser = () => {
    // Show login elements
    const loginElements = document.querySelectorAll('.login-only');
    loginElements.forEach(el => el.style.display = 'block');
    
    // Hide logged in elements
    const loggedInElements = document.querySelectorAll('.logged-in-only');
    loggedInElements.forEach(el => el.style.display = 'none');
    
    // Redirect to login page if not on login page
    if (!window.location.pathname.includes('login.html')) {
        window.location.href = 'login.html';
    }
};

// Export functions for global use
window.firebaseAuth = {
    googleSignIn,
    emailSignIn,
    emailSignUp,
    signOut: signOutUser,
    saveUserData,
    getUserData,
    saveScanResult,
    getScanHistory,
    uploadImage,
    auth,
    db,
    storage,
    app,
    analytics
};
