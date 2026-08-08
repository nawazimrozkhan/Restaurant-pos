export type Product = {
  id: string;
  category_id: string;
  name: string;
  base_price: number;
  cgst_rate: number;
  sgst_rate: number;
};

export type Category = {
  id: string;
  name: string;
  sort_order: number;
};

export type CartLine = {
  product: Product;
  qty: number;
};

export type KitchenStatus = "pending" | "cooking" | "ready" | "served";

export type OrderItemRow = {
  id: string;
  order_id: string;
  product_id: string;
  qty: number;
  unit_price: number;
  kitchen_status: KitchenStatus;
  created_at: string;
  products: { name: string } | null;
};
