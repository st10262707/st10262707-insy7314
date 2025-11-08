export const firebaseInitCode = `// src/lib/firebase.ts
import { initializeApp, getApps, type FirebaseApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your Firebase project configuration
// IMPORTANT: For security, use environment variables to store your config.
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase app
let app: FirebaseApp;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

// Initialize Firebase Authentication
const auth = getAuth(app);

// Export for use in your app
export { auth };
`;

export const npmInstallCode = `npm install firebase`;

export const signUpCode = `import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase"; // Import auth from your config file

// Note: 'email' and 'password' should come from your form state
async function signUp(email, password) {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    // Signed up successfully
    const user = userCredential.user;
    console.log("User signed up:", user);
    // ...
  } catch (error) {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.error("Sign up error:", errorCode, errorMessage);
    // ..
  }
}`;

export const signInCode = `import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase"; // Import auth from your config file

// Note: 'email' and 'password' should come from your form state
async function signIn(email, password) {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    // Signed in successfully
    const user = userCredential.user;
    console.log("User signed in:", user);
    // ...
  } catch (error) {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.error("Sign in error:", errorCode, errorMessage);
  }
}`;
