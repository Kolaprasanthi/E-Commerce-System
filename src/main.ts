import { Product } from "./models/Product.js";
import { calculateTax } from "./utils/taxCalculator.js";
import { fetchProducts } from "./services/apiService.js";
import { handleError } from "./utils/errorHandler.js";

async function main(): Promise<void> {
    try {
        const products = await fetchProducts();

        products.forEach((item) => {
            const product = new Product(
                item.id,
                item.title,
                item.description,
                item.category,
                item.price,
                item.discountPercentage
             
            );

            product.displayDetails();

            const discountedPrice = product.getPriceWithDiscount();

            const tax = calculateTax(
                discountedPrice,
                product.category
            );

            const finalPrice = discountedPrice + tax;

            console.log(`Tax Amount: $${tax.toFixed(2)}`);
            console.log(`Final Price with Tax: $${finalPrice.toFixed(2)}`);
            console.log("--------------------------------");
        });

    } catch (error) {
        handleError(error);
    }
}

main();