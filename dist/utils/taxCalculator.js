// Tax Calculator Module (taxCalculator.ts):
// Create a calculateTax() function to handle tax calculations for products.
// This function should return the dollar amount that a product is taxed at.
//  For example, if a product costs $100 and is taxed at 10%, the function should return $10.
// Note that the product data returned from the API does not include a taxPercentage 
// field like it includes a discountPercentage field.
//  Apply a default standard tax rate of 4.75% to each product; however,
//  products with a category of “groceries” should only be taxed at 3%.|
export function calculateTax(price, category) {
    const taxPercentage = category.toLowerCase() === "groceries"
        ? 3
        : 4.75;
    const tax = (price * taxPercentage) / 100;
    return Number(tax.toFixed(2));
}
//# sourceMappingURL=taxCalculator.js.map