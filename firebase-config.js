// AUREX Firebase Configuration

export const firebaseConfig = {
  apiKey: "AIzaSyDBNIrX39pQ6dV1_yl7AhQVdYYuZ7vH9HA",
  authDomain: "nsd-team-764bf.firebaseapp.com",
  databaseURL: "https://nsd-team-764bf-default-rtdb.firebaseio.com",
  projectId: "nsd-team-764bf",
  storageBucket: "nsd-team-764bf.firebasestorage.app",
  messagingSenderId: "728005362173",
  appId: "1:728005362173:web:491f022b1b294230a25994",
  measurementId: "G-Z0V83QM292"
};

export function isFirebaseConfigured() {
  return firebaseConfig.apiKey !== "YOUR_API_KEY" &&
         firebaseConfig.projectId !== "YOUR_PROJECT_ID" &&
         firebaseConfig.databaseURL !== "YOUR_DATABASE_URL";
}