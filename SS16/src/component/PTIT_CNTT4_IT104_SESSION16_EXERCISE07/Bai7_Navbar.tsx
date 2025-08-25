import React from "react";

type Props = {
  toggleCart: () => void;
  cartCount: number;
};

export default class Navbar extends React.Component<Props> {
  render() {
    return (
      <nav style={{ padding: "10px", background: "#eee" }}>
        <button onClick={this.props.toggleCart}>
          🛒 Giỏ hàng ({this.props.cartCount})
        </button>
      </nav>
    );
  }
}
