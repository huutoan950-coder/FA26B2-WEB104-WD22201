function Category(id, name) {
  this.id = id;
  this.name = name;
  this.info = function () {
    return `Category [ID: ${this.id}, Name: ${this.name}]`;
  };
  this.rename = function (newName) {
    this.name = newName;
  };
}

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

  restock(amount) {
    if (amount > 0) {
      this.quantity += amount;
    }
  }
}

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

  clearCart() {
    this.items = [];
  }

  countItems() {
    let totalQty = 0;
    for (const item of this.items) {
      totalQty += item.qty;
    }
    return totalQty;
  }
}

const cat = new Category(2, "Accessories");
cat.rename("Tech Accessories");
console.log(cat.info());

const prod = new Product("Tai nghe", 500000, "Chống ồn", 5);
prod.restock(5);
console.log(prod.getInfo());

const myCart = new Cart();
myCart.addProduct(prod, 2);
console.log("Số lượng món:", myCart.countItems());
console.log("Tổng tiền:", myCart.getTotal());
myCart.clearCart();
console.log("Sau khi làm trống:", myCart.getCartInfo());
