// TODO_DHOSTING_V2: podpiąć weryfikację sesji PHP + password_hash (bcrypt/argon2) na serwerze

export const AUTH_STORAGE_KEY = "hala-cms-auth";
export const DEMO_FALLBACK_PASS = "halaradosc-cms";

export function getDemoPassword(): string {
  return process.env.NEXT_PUBLIC_ADMIN_DEMO_PASS || DEMO_FALLBACK_PASS;
}

export function verifyAdminPassword(password: string): boolean {
  return password === getDemoPassword();
}

function canUseStorage(): boolean {
  return typeof window !== "undefined";
}

export function isAdminAuthenticated(): boolean {
  if (!canUseStorage()) return false;
  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function setAdminAuthenticated(value: boolean): void {
  if (!canUseStorage()) return;
  try {
    if (value) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, "1");
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
    window.dispatchEvent(new Event("hala-cms-auth"));
  } catch {
    /* ignore quota / private mode */
  }
}

export function logoutAdmin(): void {
  setAdminAuthenticated(false);
}
