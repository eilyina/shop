export type CartItem = {
  id: number;
  title: string;
  price: number;
  image: string;
};

export type CartContextInit = {
  items: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: number) => void;
};

export type ProductListProps = {
  items: CartItem[];
};
