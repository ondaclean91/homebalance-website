import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore, collection, getDocs, limit, query } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

// Initialize Firebase (prevent duplicate initialization)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

/**
 * Firebase Connection & Configuration Diagnostic Test
 * Runs read-only checks and prints detailed results to the browser developer console.
 */
export async function testFirebaseConnection() {
  console.group("%c[Firebase Diagnostics] Starting Connection Test", "color: #1b589f; font-weight: bold; font-size: 14px;");
  
  let sdkSuccess = false;
  let configValid = true;

  // 1. Check Configuration Values
  console.log("Checking Firebase Configuration variables...");
  if (!firebaseConfig.projectId) {
    console.warn("⚠️ VITE_FIREBASE_PROJECT_ID is missing or empty.");
    configValid = false;
  } else {
    console.log(`✅ Project ID configured: ${firebaseConfig.projectId}`);
  }

  if (!firebaseConfig.appId) {
    console.warn("⚠️ VITE_FIREBASE_APP_ID is missing or empty.");
    configValid = false;
  } else {
    console.log(`✅ App ID configured: ${firebaseConfig.appId}`);
  }

  if (!firebaseConfig.apiKey) {
    console.warn("⚠️ VITE_FIREBASE_API_KEY is missing or empty.");
    configValid = false;
  } else {
    console.log("✅ API Key is present.");
  }

  // 2. Check SDK Initialization
  try {
    if (app && app.name) {
      sdkSuccess = true;
      console.log(`✅ Firebase SDK initialized successfully (App Name: ${app.name})`);
    } else {
      console.error("❌ Firebase SDK initialization failed: App instance is invalid.");
    }
  } catch (error) {
    console.error("❌ Firebase SDK initialization error:", error);
  }

  // 3. Check Firestore Server Reachability (Read-Only Test)
  if (sdkSuccess) {
    console.log("Testing Firestore server connection (read-only query)...");
    try {
      // Test read-only query on a sample collection 'inquiries' or 'reviews'
      const testQuery = query(collection(db, "inquiries"), limit(1));
      await getDocs(testQuery);
      console.log("✅ Firestore server connection successful! Read operation completed.");
    } catch (error: any) {
      // Distinguish between permission/security rule error vs network/connection failure
      if (error && (error.code === "permission-denied" || error.message?.includes("PERMISSION_DENIED"))) {
        console.warn("⚠️ Firestore Server Reachable, but read access was denied by security rules (Permission Error). This is normal if rules restrict public reads.");
      } else if (error && (error.code === "unavailable" || error.message?.includes("client is offline"))) {
        console.error("❌ Firestore connection failed: Network offline or server unreachable.", error);
      } else {
        console.log("ℹ️ Firestore reached with code:", error?.code || error?.message);
      }
    }
  }

  console.log("%c[Firebase Diagnostics] Test Completed", "color: #1b589f; font-weight: bold;");
  console.groupEnd();
}

// Automatically trigger test in development / console inspection
if (typeof window !== "undefined") {
  (window as any).testFirebaseConnection = testFirebaseConnection;
  // Run once on load
  setTimeout(() => {
    testFirebaseConnection().catch(() => {});
  }, 1500);
}

export { app, db, auth };
