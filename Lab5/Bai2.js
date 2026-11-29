class Product {
  constructor(name, price, description, quantity) {
    this.name = name;
    this.price = price;
    this.description = description;
    this.quantity = quantity;
  }

  getDiscountedPrice(percent) {
    return this.price * (1 - percent / 100);
  }

  updateQuantity(amount) {
    this.quantity += amount;
    if (this.quantity < 0) {
      this.quantity = 0;
    }
  }

  isInStock() {
    return this.quantity > 0;
  }

  getInfo() {
    return `${this.name} - Giá: ${this.price} - SL: ${this.quantity} - ${this.description}`;
  }

  totalValue() {
    return this.price * this.quantity;
  }
}

const p1 = new Product(
  "Chuột không dây",
  250000,
  "Pin trâu, kết nối ổn định",
  10,
);
console.log(p1.getInfo());
console.log("Giá giảm 15%:", p1.getDiscountedPrice(15));
p1.updateQuantity(-3);
console.log("Còn hàng:", p1.isInStock());
console.log("Tổng giá trị tồn kho:", p1.totalValue());
