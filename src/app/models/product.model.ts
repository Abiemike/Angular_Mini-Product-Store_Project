export interface Product {
name: any;
    id: number;
    title: string;
    price: number;
    description: string;
    category: string;
    image: string;
    selected?: boolean; // Added for selection tracking
    rating?: {
      rate: number;
      count: number;
    };
  }