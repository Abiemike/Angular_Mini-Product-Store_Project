import { Product } from './product.model';

export interface Cart {
  id?: number;
  userId: number;
  date?: string;
  products: {
    productId: number;
    quantity: number;
    product?: Product; // This can be populated when we get full details
  }[];
}
