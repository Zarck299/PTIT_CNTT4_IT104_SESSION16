import { Component } from "react";
import { products } from "./Bai8_products";
import type { Product } from "./Bai8_products";
import Cart from "./Bai8_Cart";

type State = {
  cartOpen: boolean;
  cart: Product[];
};

export default class ProductList extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      cartOpen: false,
      cart: (() => {
        const saved = localStorage.getItem("cart");
        return saved ? JSON.parse(saved) : [];
      })(),
    };
  }

  handleAddToCart = (product: Product) => {
    const { cart } = this.state;
    const existing = cart.find((item) => item.id === product.id);

    if (!existing) {
      if (product.stock > 0) {
        const updatedCart = [...cart, { ...product, stock: 1 }];
        this.setState({ cart: updatedCart });
        localStorage.setItem("cart", JSON.stringify(updatedCart));
      }
    } else {
      if (existing.stock < product.stock) {
        const updatedCart = cart.map((item) =>
          item.id === product.id ? { ...item, stock: item.stock + 1 } : item
        );
        this.setState({ cart: updatedCart });
        localStorage.setItem("cart", JSON.stringify(updatedCart));
      } else {
        alert("Số lượng sản phẩm trong kho không đủ");
      }
    }
  };

  toggleCart = () => {
    this.setState((prevState) => ({
      cartOpen: !prevState.cartOpen,
    }));
  };

  render() {
    const { cartOpen, cart } = this.state;

    return (
      <div>
        <button onClick={this.toggleCart}>🛒 Giỏ hàng</button>
        {cartOpen && <Cart cart={cart} />}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
        >
          {products.map((p) => (
            <div
              key={p.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                textAlign: "center",
              }}
            >
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <p>Giá: {p.price.toLocaleString()} đ</p>
              <p>Tồn kho: {p.stock}</p>
              <button onClick={() => this.handleAddToCart(p)}>
                Thêm vào giỏ hàng
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }
}
