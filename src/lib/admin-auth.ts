export const ADMIN_SESSION_KEY = "hopcity-admin-authenticated";

export const ADMIN_PASSWORD = "admin";

export function isAdminAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(ADMIN_SESSION_KEY) === "1";
}

export function setAdminAuthenticated(): void {
  sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
}

export function clearAdminAuthentication(): void {
  sessionStorage.removeItem(ADMIN_SESSION_KEY);
}
