export interface Product {
     id: number;
  title: string;
  price: number;
  category: string;
  description?: string; // optional
  image?: string;
  rating?: {
    rate: number;
    count: number;
  };
}
