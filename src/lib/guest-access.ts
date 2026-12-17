const GUEST_ACCESS_KEY = "hopcity-guest-list-unlocked";
const GUEST_ACCESS_EVENT = "hopcity-guest-list-unlock";

/** Password required to view the guest list / exports in the Staff Portal. */
export const GUEST_LIST_PASSWORD = "@hopcity";

export function isGuestListUnlocked(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(GUEST_ACCESS_KEY) === "1";
}

export function unlockGuestList(): void {
  sessionStorage.setItem(GUEST_ACCESS_KEY, "1");
  window.dispatchEvent(new Event(GUEST_ACCESS_EVENT));
}

export function subscribeGuestAccess(callback: () => void): () => void {
  window.addEventListener(GUEST_ACCESS_EVENT, callback);
  return () => window.removeEventListener(GUEST_ACCESS_EVENT, callback);
}
