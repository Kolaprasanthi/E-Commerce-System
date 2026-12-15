import { ApiError } from "../utils/errorHandler.js";
export async function fetchProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products");
        if (!response.ok) {
            throw new ApiError("Failed to fetch products", response.status);
        }
        const result = await response.json();
        return result.products;
    }
    catch (error) {
        throw error;
    }
}
//# sourceMappingURL=apiService.js.map