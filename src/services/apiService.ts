import { ApiError } from "../utils/errorHandler";

export async function fetchProducts(): Promise<any[]> {
    try {
        const response = await fetch("https://dummyjson.com/products");

        if (!response.ok) {
            throw new ApiError(
                "Failed to fetch products",
                response.status
            );
        }

        const data = await response.json();

        return data.products;

    } catch (error) {
        throw error;
    }
}