export const SHIPPING_METHODS = [
  'JNE Express',
  'J&T Express',
  'SiCepat Ekspres',
  'CARGO',
  'INSTANT (Kota Bandung)',
] as const;

export type ShippingMethod = (typeof SHIPPING_METHODS)[number];

export const SHIPPING_METHOD_OPTIONS = SHIPPING_METHODS.map((method) => ({
  label: method,
  value: method,
}));
