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
 * A cart line is identified by product id + chosen size + chosen color,
 * so different variants of the same product stay independent lines.
 */
const isSameLine = (item: CartItem, id: string, size: string, color: string): boolean =>
  String(item.id) === String(id) && item.size === size && item.color === color;

/**
 * Add an item to the cart or increment quantity if the same line already exists
 * @param item - The cart item to add
 */
export const addToCart = (item: Omit<CartItem, 'quantity'> & { quantity?: number }): void => {
  const currentCart = cartStore.get();
  const quantity = item.quantity || 1;
  const existingItem = currentCart.items.find((cartItem) =>
    isSameLine(cartItem, String(item.id), item.size, item.color)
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
 * Remove a single cart line (matched by id + size + color)
 * @param itemId - Product id of the line
 * @param size - Chosen size of the line
 * @param color - Chosen color of the line
 */
export const removeFromCart = (itemId: string, size: string, color: string): void => {
  const currentCart = cartStore.get();
  cartStore.set({
    ...currentCart,
    items: currentCart.items.filter((item) => !isSameLine(item, itemId, size, color)),
    lastUpdated: Date.now(),
  });
};

/**
 * Update the quantity of a cart line (matched by id + size + color)
 * @param itemId - Product id of the line
 * @param quantity - The new quantity (0 removes the line)
 * @param size - Chosen size of the line
 * @param color - Chosen color of the line
 */
export const updateCartItemQuantity = (
  itemId: string,
  quantity: number,
  size: string,
  color: string
): void => {
  const currentCart = cartStore.get();
  const items =
    quantity <= 0
      ? currentCart.items.filter((item) => !isSameLine(item, itemId, size, color))
      : currentCart.items.map((item) =>
          isSameLine(item, itemId, size, color) ? { ...item, quantity } : item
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
