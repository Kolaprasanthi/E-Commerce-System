import { ApiError } from "../utils/errorHandler.js";

export async function fetchProducts(): Promise<any[]> {
    try {
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
            throw new ApiError(
                "Failed to fetch products",
                response.status
            );
        }

        const result = await response.json() as { products: any[] };

        return result.products;

    } catch (error) {
        throw error;
    }
}