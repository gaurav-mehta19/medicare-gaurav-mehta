import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useAuth } from './AuthContext';

export type CartItem = { medicineId: number; name: string; price: number; quantity: number; stock: number };

type CartState = { items: CartItem[]; prescriptionId: number | null };

type CartContextValue = CartState & {
  totalItems: number;
  totalAmount: number;
  quantityOf: (medicineId: number) => number;
  add: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  setQuantity: (medicineId: number, quantity: number) => void;
  remove: (medicineId: number) => void;
  replace: (items: CartItem[], prescriptionId: number | null) => void;
  clear: () => void;
};

const emptyCart: CartState = { items: [], prescriptionId: null };
const CartContext = createContext<CartContextValue | null>(null);

const storageKey = (userId: number) => `medicare.cart.${userId}`;

const readCart = (userId: number | undefined): CartState => {
  if (!userId) return emptyCart;
  try {
    return { ...emptyCart, ...(JSON.parse(localStorage.getItem(storageKey(userId)) ?? '{}') as Partial<CartState>) };
  } catch {
    return emptyCart;
  }
};

const clampQuantity = (quantity: number, stock: number) => Math.max(1, Math.min(quantity, stock));

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState<CartState>(() => readCart(user?.id));

  useEffect(() => setCart(readCart(user?.id)), [user?.id]);

  useEffect(() => {
    if (user) localStorage.setItem(storageKey(user.id), JSON.stringify(cart));
  }, [cart, user]);

  const add = useCallback((item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    setCart((current) => {
      const existing = current.items.find((entry) => entry.medicineId === item.medicineId);
      const items = existing
        ? current.items.map((entry) =>
            entry.medicineId === item.medicineId
              ? { ...entry, ...item, quantity: clampQuantity(entry.quantity + quantity, item.stock) }
              : entry,
          )
        : [...current.items, { ...item, quantity: clampQuantity(quantity, item.stock) }];
      return { ...current, items };
    });
  }, []);

  const setQuantity = useCallback((medicineId: number, quantity: number) => {
    setCart((current) => ({
      ...current,
      items: current.items.map((entry) =>
        entry.medicineId === medicineId ? { ...entry, quantity: clampQuantity(quantity, entry.stock) } : entry,
      ),
    }));
  }, []);

  const remove = useCallback((medicineId: number) => {
    setCart((current) => {
      const items = current.items.filter((entry) => entry.medicineId !== medicineId);
      return { items, prescriptionId: items.length === 0 ? null : current.prescriptionId };
    });
  }, []);

  const replace = useCallback((items: CartItem[], prescriptionId: number | null) => setCart({ items, prescriptionId }), []);
  const clear = useCallback(() => setCart(emptyCart), []);

  const value = useMemo<CartContextValue>(
    () => ({
      ...cart,
      totalItems: cart.items.reduce((sum, item) => sum + item.quantity, 0),
      totalAmount: cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      quantityOf: (medicineId) => cart.items.find((item) => item.medicineId === medicineId)?.quantity ?? 0,
      add,
      setQuantity,
      remove,
      replace,
      clear,
    }),
    [cart, add, setQuantity, remove, replace, clear],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used inside CartProvider');
  return context;
};
