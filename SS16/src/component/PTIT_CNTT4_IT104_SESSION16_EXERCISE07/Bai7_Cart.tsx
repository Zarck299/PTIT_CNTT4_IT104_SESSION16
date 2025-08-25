import React from "react";

type CartItem = {
  id: number;
  name: string;
  price: number;
  quantity: number;
};

type Props = {
  cart: CartItem[];
  removeFromCart: (id: number) => void;
  toggleCart: () => void;
};

export default class Cart extends React.Component<Props> {
  getTotal = () => {
    return this.props.cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  render() {
    return (
      <div style={{ border: "1px solid #aaa", padding: "20px", marginTop: "20px" }}>
        <h2>Giỏ hàng</h2>
        <button onClick={this.props.toggleCart}>Đóng</button>
        {this.props.cart.length === 0 ? (
          <p>Chưa có sản phẩm nào.</p>
        ) : (
          <ul>
            {this.props.cart.map((item) => (
              <li key={item.id}>
                {item.name} x {item.quantity} = {item.price * item.quantity}₫
                <button onClick={() => this.props.removeFromCart(item.id)}>❌</button>
              </li>
            ))}
          </ul>
        )}
        <h3>Tổng tiền: {this.getTotal()}₫</h3>
      </div>
    );
  }
}
