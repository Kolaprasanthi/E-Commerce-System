export class Product {
    //    "id": 1,
    //   "title": "Essence Mascara Lash Princess",
    //   "description": "The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.",
    //   "category": "beauty",
    //   "price": 9.99,
    //   "discountPercentage": 10.48,
    //   "rating": 2.56,
    //   "stock": 99,
    id;
    title;
    description;
    category;
    price;
    discountPercentage;
    constructor(id, title, descrption, category, price, discountPercentage) {
        this.id = id;
        this.title = title;
        this.description = descrption;
        this.category = category;
        this.price = price;
        this.discountPercentage = discountPercentage;
    }
    displayDetails() {
        console.log(`Product ID: ${this.id}`);
        console.log(`Title: ${this.title}`);
        console.log(`Description: ${this.description}`);
        console.log(`Category: ${this.category}`);
        console.log(`Price: $${this.price}`);
        console.log(`Discount: ${this.discountPercentage}%`);
    }
    getPriceWithDiscount() {
        const discount = (this.price * this.discountPercentage) / 100;
        return Number((this.price - discount).toFixed(2));
    }
}
//# sourceMappingURL=Product.js.map