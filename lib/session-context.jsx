"use client";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { api } from "./client-api";

const SessionContext = createContext(null);

export function SessionProvider({ initialUser, children }) {
  const router = useRouter();
  const [user, setUser] = useState(initialUser ?? null);

  const signIn = useCallback(async (path, body) => {
    const { user } = await api(path, { method: "POST", body });
    setUser(user);
    router.refresh();
    return user;
  }, [router]);

  const value = useMemo(() => ({
    user,
    setUser,
    login: (credentials) => signIn("/api/auth/login", credentials),
    signup: (details) => signIn("/api/auth/signup", details),
    loginDemo: (role) => signIn("/api/auth/demo", { role }),
    logout: async () => {
      await api("/api/auth/logout", { method: "POST" });
      setUser(null);
      router.push("/");
      router.refresh();
    },
  }), [user, signIn, router]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export const useSession = () => useContext(SessionContext);
