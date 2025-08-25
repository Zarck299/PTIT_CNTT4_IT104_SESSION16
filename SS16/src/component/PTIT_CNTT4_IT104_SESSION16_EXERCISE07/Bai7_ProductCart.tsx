import React from "react";

type Product = {
  id: number;
  name: string;
  price: number;
};

type Props = {
  product: Product;
  addToCart: (p: Product) => void;
};

export default class ProductCart extends React.Component<Props> {
  render() {
    const { product } = this.props;
    return (
      <div style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "6px" }}>
        <h3>{product.name}</h3>
        <p>Giá: {product.price}₫</p>
        <button onClick={() => this.props.addToCart(product)}>Thêm vào giỏ</button>
      </div>
    );
  }
}
