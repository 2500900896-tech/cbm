export type AuthUser = {
  email: string;
};

export function getAuthUser(): AuthUser | null {
  if (typeof window === "undefined") {
    return null;
  }

  const raw = window.localStorage.getItem("cbmAuthUser");
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function setAuthUser(email: string) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem("cbmAuthUser", JSON.stringify({ email }));
}

export function removeAuthUser() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem("cbmAuthUser");
}
