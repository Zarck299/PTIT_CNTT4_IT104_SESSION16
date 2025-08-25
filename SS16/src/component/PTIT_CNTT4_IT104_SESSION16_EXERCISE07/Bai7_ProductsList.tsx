import React from "react";
import ProductCart from "./Bai7_ProductCart";

type Product = {
  id: number;
  name: string;
  price: number;
};

type Props = {
  products: Product[];
  addToCart: (p: Product) => void;
};

export default class ProductList extends React.Component<Props> {
  render() {
    return (
      <div style={{ display: "flex", gap: "20px", marginTop: "20px" }}>
        {this.props.products.map((p) => (
          <ProductCart key={p.id} product={p} addToCart={this.props.addToCart} />
        ))}
      </div>
    );
  }
}
