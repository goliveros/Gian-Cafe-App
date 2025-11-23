export interface Product {
  id: number;
  name: string;
  basePrice: number;
  description: string;
  category: string;
  sizes: {
    size: string,
    price: number
  }[]
}[]

export interface ProductState {
  products: Product[];
  status: "pending" | "fulfilled" | "rejected";
}

export interface ProductCart {
  id: number,
  name: string,
  quantity: number,
  size: string
  sizePrice: number
  itemTotalPrice: number
}