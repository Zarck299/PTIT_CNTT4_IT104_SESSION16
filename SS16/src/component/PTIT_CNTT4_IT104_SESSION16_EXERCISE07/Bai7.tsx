import React from "react";
import Navbar from "./Bai7_Navbar";
import ProductList from "./Bai7_ProductsList";
import Cart from "./Bai7_Cart";

type Product = {
  id: number;
  name: string;
  price: number;
};

type CartItem = Product & { quantity: number };

type State = {
  cartOpen: boolean;
  cart: CartItem[];
};

export default class Exercise07 extends React.Component<{}, State> {
  state: State = {
    cartOpen: false,
    cart: []
  };

  // danh sách sản phẩm mẫu
  products: Product[] = [
    { id: 1, name: "Sản phẩm A", price: 100 },
    { id: 2, name: "Sản phẩm B", price: 200 },
    { id: 3, name: "Sản phẩm C", price: 300 }
  ];

  toggleCart = () => {
    this.setState({ cartOpen: !this.state.cartOpen });
  };

  addToCart = (product: Product) => {
    const cart = [...this.state.cart];
    const index = cart.findIndex((item) => item.id === product.id);

    if (index >= 0) {
      cart[index].quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    this.setState({ cart });
  };

  removeFromCart = (id: number) => {
    const cart = this.state.cart.filter((item) => item.id !== id);
    this.setState({ cart });
  };

  render() {
    return (
      <div>
        <Navbar
          toggleCart={this.toggleCart}
          cartCount={this.state.cart.reduce((sum, item) => sum + item.quantity, 0)}
        />
        <ProductList products={this.products} addToCart={this.addToCart} />
        {this.state.cartOpen && (
          <Cart
            cart={this.state.cart}
            removeFromCart={this.removeFromCart}
            toggleCart={this.toggleCart}
          />
        )}
      </div>
    );
  }
}
