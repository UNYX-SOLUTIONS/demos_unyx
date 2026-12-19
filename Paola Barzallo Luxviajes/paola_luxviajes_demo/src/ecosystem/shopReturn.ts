export type ShopReturnState = {
  category: string;
  scrollY: number;
  savedAt: number;
};

const SHOP_RETURN_KEY = "pao-shop-return-state";

export function saveShopReturnState(category: string, scrollY: number) {
  try {
    window.sessionStorage.setItem(
      SHOP_RETURN_KEY,
      JSON.stringify({ category, scrollY, savedAt: Date.now() })
    );
  } catch {
    /* almacenamiento no disponible */
  }
}

export function readShopReturnState(): ShopReturnState | null {
  try {
    const raw = window.sessionStorage.getItem(SHOP_RETURN_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ShopReturnState>;
    if (typeof parsed.category !== "string") return null;
    if (typeof parsed.scrollY !== "number") return null;
    if (typeof parsed.savedAt !== "number") return null;
    return {
      category: parsed.category,
      scrollY: parsed.scrollY,
      savedAt: parsed.savedAt,
    };
  } catch {
    return null;
  }
}

export function consumeShopReturnState(): ShopReturnState | null {
  const state = readShopReturnState();
  try {
    window.sessionStorage.removeItem(SHOP_RETURN_KEY);
  } catch {
    /* almacenamiento no disponible */
  }
  return state;
}

export function getShopPath(category?: string | null) {
  return category && category !== "todos"
    ? `/shop?categoria=${encodeURIComponent(category)}`
    : "/shop";
}
