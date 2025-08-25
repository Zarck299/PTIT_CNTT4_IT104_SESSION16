export type Product = {
  id: number;
  name: string;
  image: string;
  price: number;
  stock: number;
};

export const products: Product[] = [
  {
    id: 1,
    name: "Laptop",
    image: "https://via.placeholder.com/150",
    price: 20000000,
    stock: 5,
  },
  {
    id: 2,
    name: "Điện thoại",
    image: "https://via.placeholder.com/150",
    price: 15000000,
    stock: 8,
  },
  {
    id: 3,
    name: "Tai nghe",
    image: "https://via.placeholder.com/150",
    price: 500000,
    stock: 12,
  },
  {
    id: 4,
    name: "Bàn phím",
    image: "https://via.placeholder.com/150",
    price: 800000,
    stock: 6,
  },
  {
    id: 5,
    name: "Chuột",
    image: "https://via.placeholder.com/150",
    price: 400000,
    stock: 10,
  },
];
