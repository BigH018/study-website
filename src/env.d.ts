// Build-time env vars (Vite exposes only VITE_*; merged into vite/client's ImportMetaEnv).
// Firebase values come from .env.local locally and from GitHub Actions secrets in CI (CLAUDE.md §6.17).
// All optional: without them, sync is hidden.
interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY?: string;
  readonly VITE_FIREBASE_AUTH_DOMAIN?: string;
  readonly VITE_FIREBASE_PROJECT_ID?: string;
  readonly VITE_FIREBASE_APP_ID?: string;
  /** '1' only in the local sync E2E build: use the Firebase emulators. */
  readonly VITE_FIREBASE_EMULATOR?: string;
}
