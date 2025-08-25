import { Component } from "react";
import type { Product } from "./Bai8_products";

type CartProps = {
  cart: Product[];
};

export default class Cart extends Component<CartProps> {
  render() {
    const { cart } = this.props;

    return (
      <div style={{ border: "1px solid black", padding: "10px", marginTop: "10px" }}>
        <h2>Giỏ hàng</h2>
        {cart.length === 0 ? (
          <p>Giỏ hàng trống</p>
        ) : (
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                {item.name} - Số lượng: {item.stock}
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
}
