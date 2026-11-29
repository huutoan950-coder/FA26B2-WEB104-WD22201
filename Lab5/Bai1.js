function Category(id, name) {
  this.id = id;
  this.name = name;
  this.info = function () {
    return `Category [ID: ${this.id}, Name: ${this.name}]`;
  };
}

let category1 = new Category(1, "Electronics");
console.log(category1.info());
