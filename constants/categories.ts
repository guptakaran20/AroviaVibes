export const PRODUCT_CATEGORIES = ["Men", "Women", "Unisex", "Body Wash"] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];
