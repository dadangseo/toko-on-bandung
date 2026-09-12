import { persistentAtom } from '@nanostores/persistent';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
  weight: number; // in grams
}

export interface Cart {
  items: CartItem[];
  lastUpdated: number;
}

const defaultCart: Cart = {
  items: [],
  lastUpdated: Date.now(),
};

/**
 * Persistent Nano Store for shopping cart
 * Uses browser localStorage to persist cart state across sessions
 */
export const cartStore = persistentAtom<Cart>('toko-on-bandung-cart', defaultCart, {
  encode: JSON.stringify,
  decode: JSON.parse,
});

/**
 * Add an item to the cart or increment quantity if item already exists
 * @param item - The cart item to add
 */
export const addToCart = (item: Omit<CartItem, 'quantity'> & { quantity?: number }): void => {
  cartStore.set((currentCart) => {
    const existingItem = currentCart.items.find(
      (cartItem) =>
        cartItem.id === item.id &&
        cartItem.size === item.size &&
        cartItem.color === item.color
    );

    if (existingItem) {
      existingItem.quantity += item.quantity || 1;
    } else {
      currentCart.items.push({
        id: item.id,
        name: item.name,
        price: item.price,
        size: item.size,
        color: item.color,
        quantity: item.quantity || 1,
        weight: item.weight,
      });
    }

    return {
      ...currentCart,
      lastUpdated: Date.now(),
    };
  });
};

/**
 * Remove an item from the cart
 * @param itemId - The unique identifier of the cart item
 */
export const removeFromCart = (itemId: string): void => {
  cartStore.set((currentCart) => ({
    ...currentCart,
    items: currentCart.items.filter((item) => item.id !== itemId),
    lastUpdated: Date.now(),
  }));
};

/**
 * Update the quantity of an item in the cart
 * @param itemId - The unique identifier of the cart item
 * @param quantity - The new quantity (0 removes the item)
 */
export const updateCartItemQuantity = (itemId: string, quantity: number): void => {
  cartStore.set((currentCart) => {
    if (quantity <= 0) {
      return {
        ...currentCart,
        items: currentCart.items.filter((item) => item.id !== itemId),
        lastUpdated: Date.now(),
      };
    }

    return {
      ...currentCart,
      items: currentCart.items.map((item) =>
        item.id === itemId ? { ...item, quantity } : item
      ),
      lastUpdated: Date.now(),
    };
  });
};

/**
 * Clear all items from the cart
 */
export const clearCart = (): void => {
  cartStore.set({
    items: [],
    lastUpdated: Date.now(),
  });
};

/**
 * Get the total number of items in the cart
 */
export const getCartItemCount = (cart: Cart): number => {
  return cart.items.reduce((total, item) => total + item.quantity, 0);
};

/**
 * Get the total price of all items in the cart
 */
export const getCartTotal = (cart: Cart): number => {
  return cart.items.reduce((total, item) => total + item.price * item.quantity, 0);
};

/**
 * Get the total weight of all items in the cart (in grams)
 */
export const getCartTotalWeight = (cart: Cart): number => {
  return cart.items.reduce((total, item) => total + item.weight * item.quantity, 0);
};
