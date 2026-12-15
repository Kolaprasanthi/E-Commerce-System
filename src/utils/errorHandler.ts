export class ApiError extends Error {
    statusCode: number;

    constructor(message: string, statusCode: number) {
        super(message);
        this.name = "ApiError";
        this.statusCode = statusCode;
    }
}

export function handleError(error: unknown): void {
    if (error instanceof ApiError) {
        console.error(`API Error ${error.statusCode}: ${error.message}`);
    } else if (error instanceof TypeError) {
        console.error("Type or network error:", error.message);
    } else if (error instanceof Error) {
        console.error("Error:", error.message);
    } else {
        console.error("An unexpected error occurred.");
    }
}