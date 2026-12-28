"use client";

import { useSyncExternalStore } from "react";

/** Change it when the banner offers something new. Everyone is then asked again. */
const VERSION = "2026-12";
const STORAGE_KEY = "cookie-consent";

interface CookieConsent {
  version: string;
  analytics: boolean;
}

let current: CookieConsent | null = null;
let hasRead = false;
let isOpen = false;
const listeners = new Set<() => void>();

function read(): CookieConsent | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (saved?.version !== VERSION || typeof saved.analytics !== "boolean") {
      return null;
    }
    return { version: VERSION, analytics: saved.analytics };
  } catch {
    return null;
  }
}

function notify() {
  for (const listener of listeners) listener();
}

export function getConsent(): CookieConsent | null {
  if (!hasRead && typeof window !== "undefined") {
    current = read();
    hasRead = true;
  }
  return current;
}

export function chooseCookies(analytics: boolean) {
  isOpen = false;
  hasRead = true;
  current = { version: VERSION, analytics };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
  } catch {
    // Storage is blocked. The choice then lasts until the page is reloaded.
  }
  notify();
}

/** Opens the banner again so the person can change their mind. */
export function openCookieSettings() {
  isOpen = true;
  notify();
}

export function closeCookieSettings() {
  isOpen = false;
  notify();
}

function subscribe(listener: () => void) {
  // Another tab changed the choice.
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    current = read();
    listener();
  };
  listeners.add(listener);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** The saved choice: null when nothing is chosen, undefined while rendering on
 * the server, where it can't be known. */
export function useCookieConsent(): CookieConsent | null | undefined {
  return useSyncExternalStore(subscribe, getConsent, () => undefined);
}

export function useCookieSettingsOpen(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => isOpen,
    () => false,
  );
}
