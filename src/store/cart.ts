import { persistentAtom } from '@nanostores/persistent';

export interface CartItem {
  id: string;
  name: string;
  image?: string;
  galleryImage?: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
  weight: number; // in grams
  note?: string;
  cod?: boolean;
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
export const cartStore = persistentAtom<Cart>('kaos-polos-bandung-cart', defaultCart, {
  encode: JSON.stringify,
  decode: JSON.parse,
});

/**
 * Add an item to the cart or increment quantity if item already exists
 * @param item - The cart item to add
 */
export const addToCart = (item: Omit<CartItem, 'quantity'> & { quantity?: number }): void => {
  const currentCart = cartStore.get();
  const quantity = item.quantity || 1;
  const existingItem = currentCart.items.find(
    (cartItem) =>
      String(cartItem.id) === String(item.id) &&
      cartItem.size === item.size &&
      cartItem.color === item.color
  );
  const items = existingItem
    ? currentCart.items.map((cartItem) =>
        cartItem === existingItem
          ? { ...cartItem, quantity: cartItem.quantity + quantity }
          : cartItem
      )
    : [
        ...currentCart.items,
        {
          id: String(item.id),
          name: item.name,
          image: item.image,
          galleryImage: item.galleryImage,
          price: item.price,
          size: item.size,
          color: item.color,
          quantity,
          weight: item.weight,
          note: item.note?.trim() || undefined,
          cod: item.cod,
        },
      ];

  cartStore.set({ items, lastUpdated: Date.now() });
};

/**
 * Remove an item from the cart
 * @param itemId - The unique identifier of the cart item
 */
export const removeFromCart = (itemId: string): void => {
  const currentCart = cartStore.get();
  cartStore.set({
    ...currentCart,
    items: currentCart.items.filter((item) => String(item.id) !== String(itemId)),
    lastUpdated: Date.now(),
  });
};

/**
 * Update the quantity of an item in the cart
 * @param itemId - The unique identifier of the cart item
 * @param quantity - The new quantity (0 removes the item)
 */
export const updateCartItemQuantity = (itemId: string, quantity: number): void => {
  const currentCart = cartStore.get();
  const items = quantity <= 0
    ? currentCart.items.filter((item) => String(item.id) !== String(itemId))
    : currentCart.items.map((item) =>
      String(item.id) === String(itemId) ? { ...item, quantity } : item
      );

  cartStore.set({ ...currentCart, items, lastUpdated: Date.now() });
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
