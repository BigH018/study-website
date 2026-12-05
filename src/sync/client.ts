// Firebase client for progress sync (CLAUDE.md §6.17). Loaded with dynamic import() only when sync
// is used, so local-only visitors never download the Firebase SDK.
//
// Cloud layout: one Firestore document per Google account, users/{uid}:
//   { app: 'cst-study', v: 1, enc: 'gzip' | 'json', data: Bytes | string, bytes, device, updatedAt }
// `data` is the Progress JSON minus device-local sessions (lib/sync.ts toSyncPayload), gzipped when the
// browser supports CompressionStream (Chrome/Edge, Safari 16.4+), so the 1 MiB document limit is far off.
import { initializeApp } from 'firebase/app';
import {
  browserLocalPersistence,
  browserPopupRedirectResolver,
  connectAuthEmulator,
  GoogleAuthProvider,
  indexedDBLocalPersistence,
  initializeAuth,
  onAuthStateChanged,
  signInWithCredential,
  signInWithPopup,
  signOut as fbSignOut,
  type User,
} from 'firebase/auth';
import { Bytes, connectFirestoreEmulator, doc, getFirestore, onSnapshot, runTransaction, serverTimestamp, type DocumentData } from 'firebase/firestore';
import { migrate } from '../lib/storage';
import { mergeProgress, sameSyncedData, toSyncPayload } from '../lib/sync';
import type { Progress } from '../types';
import { firebaseConfig, USERS_COLLECTION } from './config';
import type { SyncUser } from './engine';

const app = initializeApp(firebaseConfig);
// Explicit resolver so the popup can open straight from the click (Safari blocks late popups).
const auth = initializeAuth(app, {
  persistence: [indexedDBLocalPersistence, browserLocalPersistence],
  popupRedirectResolver: browserPopupRedirectResolver,
});
const db = getFirestore(app);

// Local test builds only (VITE_FIREBASE_EMULATOR=1, tests/e2e/sync.spec.ts): talk to the Firebase
// emulators and sign in without a popup. Production builds never set it, so this is dropped there.
const EMULATOR = import.meta.env.VITE_FIREBASE_EMULATOR === '1';
if (EMULATOR) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}

const toSyncUser = (u: User): SyncUser => ({ uid: u.uid, name: u.displayName ?? '', email: u.email ?? '' });

/** Firestore's hard limit is 1 MiB per document; stay well under it. */
const MAX_BYTES = 900_000;

export function watchAuth(cb: (user: SyncUser | null) => void): () => void {
  return onAuthStateChanged(auth, (u) => cb(u ? toSyncUser(u) : null));
}

export async function signIn(): Promise<void> {
  if (EMULATOR) {
    const email = localStorage.getItem('cst-test-account') ?? 'student@example.com';
    const token = JSON.stringify({ sub: email, email, email_verified: true, name: 'Test Student' });
    await signInWithCredential(auth, GoogleAuthProvider.credential(token));
    return;
  }
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  await signInWithPopup(auth, provider);
}

export function signOut(): Promise<void> {
  return fbSignOut(auth);
}

// ---------------------------------------------------------------- encoding

async function gzip(text: string): Promise<Uint8Array> {
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream('gzip'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

async function gunzip(bytes: Uint8Array): Promise<string> {
  const stream = new Blob([bytes as BlobPart]).stream().pipeThrough(new DecompressionStream('gzip'));
  return new Response(stream).text();
}

async function encode(p: Progress, device: string): Promise<DocumentData> {
  const json = JSON.stringify(toSyncPayload(p));
  const base = { app: 'cst-study', v: 1, bytes: json.length, device, updatedAt: serverTimestamp() };
  if (typeof CompressionStream === 'function') {
    const gz = await gzip(json);
    if (gz.byteLength > MAX_BYTES) throw new SyncError('too-large');
    return { ...base, enc: 'gzip', data: Bytes.fromUint8Array(gz) };
  }
  if (json.length > MAX_BYTES) throw new SyncError('too-large');
  return { ...base, enc: 'json', data: json };
}

async function decode(d: DocumentData | undefined): Promise<Progress | null> {
  if (!d || d.app !== 'cst-study') return null;
  if (d.enc === 'gzip' && d.data instanceof Bytes) return migrate(JSON.parse(await gunzip(d.data.toUint8Array())));
  if (d.enc === 'json' && typeof d.data === 'string') return migrate(JSON.parse(d.data));
  return null;
}

export class SyncError extends Error {
  readonly code: string;
  constructor(code: 'too-large') {
    super(code);
    this.code = code;
  }
}

// ---------------------------------------------------------------- sync

const userDoc = (uid: string) => doc(db, USERS_COLLECTION, uid);

/**
 * Read the cloud copy, merge local into it and write the result back, atomically (a transaction, so
 * a change from another device in between is never overwritten). Returns the merged progress, which
 * the caller merges into local state. Writes nothing when the cloud already has the same data.
 */
export async function pushMerged(uid: string, local: Progress, device: string): Promise<Progress> {
  const ref = userDoc(uid);
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(ref);
    const remote = snap.exists() ? await decode(snap.data()) : null;
    const merged = remote ? mergeProgress(local, remote) : local;
    if (!remote || !sameSyncedData(merged, remote)) tx.set(ref, await encode(merged, device));
    return merged;
  });
}

/** Live updates from other devices. Our own pending writes are skipped. */
export function watchRemote(uid: string, onData: (p: Progress) => void, onError: (e: unknown) => void): () => void {
  return onSnapshot(
    userDoc(uid),
    (snap) => {
      if (snap.metadata.hasPendingWrites || !snap.exists()) return;
      decode(snap.data()).then((p) => p && onData(p), onError);
    },
    onError,
  );
}
