import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { getMe, login as loginRequest, logout as logoutRequest, type UserDto } from "../services/authEndpoints";
import { AuthContext } from "./auth";

const TOKEN = "auth_token";
const REFRESH = "auth_refresh_token";
const USER = "auth_user";

function storedUser(): UserDto | null {
  try {
    const raw = localStorage.getItem(USER);
    return raw ? (JSON.parse(raw) as UserDto) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserDto | null>(storedUser);
  const [isLoading, setIsLoading] = useState(() => localStorage.getItem(TOKEN) !== null);

  const clear = useCallback(() => {
    localStorage.removeItem(TOKEN);
    localStorage.removeItem(REFRESH);
    localStorage.removeItem(USER);
    setUser(null);
  }, []);

  useEffect(() => {
    if (localStorage.getItem(TOKEN) === null) return;
    let ignore = false;

    const hydrate = async () => {
      try {
        const me = await getMe();
        if (ignore) return;
        setUser(me);
        localStorage.setItem(USER, JSON.stringify(me));
      } catch {
        if (!ignore) clear();
      } finally {
        if (!ignore) setIsLoading(false);
      }
    };

    hydrate();
    return () => {
      ignore = true;
    };
  }, [clear]);

  useEffect(() => {
    window.addEventListener("auth:logout", clear);
    return () => window.removeEventListener("auth:logout", clear);
  }, [clear]);

  const refreshUser = useCallback(async () => {
    const me = await getMe();
    localStorage.setItem(USER, JSON.stringify(me));
    setUser(me);
  }, []);

  const signIn = useCallback(
    async (token: string, refreshToken: string) => {
      localStorage.setItem(TOKEN, token);
      localStorage.setItem(REFRESH, refreshToken);
      await refreshUser();
    },
    [refreshUser],
  );

  const login = useCallback(
    async (email: string, password: string) => {
      const data = await loginRequest(email, password);
      await signIn(data.token, data.refreshToken);
    },
    [signIn],
  );

  const logout = useCallback(async () => {
    const refreshToken = localStorage.getItem(REFRESH);
    if (refreshToken) await logoutRequest(refreshToken).catch(() => undefined);
    clear();
  }, [clear]);

  const value = useMemo(
    () => ({ user, isLoading, login, signIn, logout, refreshUser }),
    [user, isLoading, login, signIn, logout, refreshUser],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
