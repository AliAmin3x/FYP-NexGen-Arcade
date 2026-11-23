"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "react-toastify";
import { api } from "./client-api";
import { useSession } from "./session-context";

const StoreContext = createContext(null);
const idsOf = (entries) => new Set(entries.map((e) => e.game.id));

/**
 * Keeps the signed-in user's cart, wishlist and library ids in one place so every
 * game card shows the right state and the navbar can show the cart count.
 */
export function StoreProvider({ children }) {
  const { user } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [cart, setCart] = useState(new Set());
  const [wishlist, setWishlist] = useState(new Set());
  const [owned, setOwned] = useState(new Set());

  const refresh = useCallback(async () => {
    if (!user) {
      setCart(new Set()); setWishlist(new Set()); setOwned(new Set());
      return;
    }
    try {
      const [c, w, l] = await Promise.all([api("/api/cart"), api("/api/favorites"), api("/api/library")]);
      setCart(idsOf(c)); setWishlist(idsOf(w)); setOwned(idsOf(l));
    } catch {
      // Not fatal: cards just render without cart/wishlist state.
    }
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);

  const requireUser = useCallback(() => {
    if (user) return true;
    toast.info("Sign in to continue");
    router.push(`/login?next=${encodeURIComponent(pathname)}`);
    return false;
  }, [user, router, pathname]);

  const run = useCallback(async (fn, success) => {
    if (!requireUser()) return false;
    try {
      await fn();
      if (success) toast.success(success);
      return true;
    } catch (err) {
      toast.error(err.message);
      return false;
    }
  }, [requireUser]);

  const value = useMemo(() => ({
    cart, wishlist, owned, refresh,
    addToCart: (game) => run(async () => {
      setCart(idsOf(await api("/api/cart", { method: "POST", body: { gameId: game.id } })));
    }, `${game.title} added to cart`),
    removeFromCart: (game) => run(async () => {
      await api(`/api/cart/${game.id}`, { method: "DELETE" });
      setCart((s) => { const n = new Set(s); n.delete(game.id); return n; });
    }),
    toggleWishlist: (game) => {
      const saved = wishlist.has(game.id);
      return run(async () => {
        if (saved) {
          await api(`/api/favorites/${game.id}`, { method: "DELETE" });
          setWishlist((s) => { const n = new Set(s); n.delete(game.id); return n; });
        } else {
          setWishlist(idsOf(await api("/api/favorites", { method: "POST", body: { gameId: game.id } })));
        }
      }, saved ? "Removed from wishlist" : "Saved to wishlist");
    },
    removeFromWishlist: (game) => run(async () => {
      await api(`/api/favorites/${game.id}`, { method: "DELETE" });
      setWishlist((s) => { const n = new Set(s); n.delete(game.id); return n; });
    }),
    claim: (game) => run(async () => {
      await api("/api/library", { method: "POST", body: { gameId: game.id } });
      setOwned((s) => new Set(s).add(game.id));
    }, `${game.title} added to your library`),
  }), [cart, wishlist, owned, refresh, run]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export const useStore = () => useContext(StoreContext);
