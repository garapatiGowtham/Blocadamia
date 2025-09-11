// Minimal browser polyfills for Node globals used by some deps (e.g., @thalalabs/surf)
// Avoid heavy polyfill plugins; set only what's needed.
import { Buffer } from "buffer";

declare global {
  interface Window { global?: any; process?: any; Buffer?: typeof Buffer }
}

if (typeof window !== "undefined") {
  if (!window.global) (window as any).global = window;
  if (!window.Buffer) (window as any).Buffer = Buffer;
  if (!window.process) (window as any).process = { env: {} };
}
