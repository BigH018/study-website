// Firebase web config from build-time env vars (never committed; see CLAUDE.md §6.17).
// The config is public by design once built: Firestore security rules (users/{uid}, owner-only)
// protect the data. When any value is missing (forks, CI without secrets), sync is unavailable
// and the app works exactly as before, local-only.
const env = import.meta.env;

export const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY ?? '',
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN ?? '',
  projectId: env.VITE_FIREBASE_PROJECT_ID ?? '',
  appId: env.VITE_FIREBASE_APP_ID ?? '',
};

export const SYNC_AVAILABLE = Object.values(firebaseConfig).every((v) => v.trim() !== '');

/** Firestore collection: one document per Google account, users/{uid}. */
export const USERS_COLLECTION = 'users';

/** localStorage key remembering a signed-in account, so the Firebase SDK is only downloaded for sync users. */
export const SYNC_HINT_KEY = 'cst-sync';
