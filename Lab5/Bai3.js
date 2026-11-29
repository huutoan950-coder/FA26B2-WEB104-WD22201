class Cart {
  constructor() {
    this.items = [];
  }

  addProduct(product, qty) {
    const found = this.items.find((item) => item.product.name === product.name);
    if (found) {
      found.qty += qty;
    } else {
      this.items.push({ product, qty });
    }
  }

  removeProduct(productName) {
    this.items = this.items.filter((item) => item.product.name !== productName);
  }

  updateProductQuantity(productName, qty) {
    const found = this.items.find((item) => item.product.name === productName);
    if (found) {
      if (qty <= 0) {
        this.removeProduct(productName);
      } else {
        found.qty = qty;
      }
    }
  }

  getTotal() {
    let sum = 0;
    for (const item of this.items) {
      sum += item.product.price * item.qty;
    }
    return sum;
  }

  getCartInfo() {
    return this.items;
  }
}

const cart = new Cart();
cart.addProduct({ name: "Bàn phím cơ", price: 950000 }, 1);
cart.addProduct({ name: "Lót chuột", price: 120000 }, 2);
cart.updateProductQuantity("Lót chuột", 1);
console.log("Giỏ hàng:", cart.getCartInfo());
console.log("Tổng tiền:", cart.getTotal());
cart.removeProduct("Lót chuột");
console.log("Sau khi xóa:", cart.getCartInfo());
