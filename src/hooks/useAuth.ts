"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
  userId: string;
  name: string;
  email: string;
}

export function useAuth(redirectIfUnauthenticated = true) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    async function fetchUser() {
      try {
        const res = await fetch("/api/auth/me");
        if (!res.ok) {
          if (redirectIfUnauthenticated) router.push("/login");
          setUser(null);
        } else {
          const data = await res.json();
          setUser(data.user);
        }
      } catch {
        if (redirectIfUnauthenticated) router.push("/login");
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, [redirectIfUnauthenticated, router]);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
  }

  return { user, loading, logout };
}
