export class ApiError extends Error {
    statusCode;
    constructor(message, statusCode) {
        super(message);
        this.name = "ApiError";
        this.statusCode = statusCode;
    }
}
export function handleError(error) {
    if (error instanceof ApiError) {
        console.error(`API Error ${error.statusCode}: ${error.message}`);
    }
    else if (error instanceof TypeError) {
        console.error("Type or network error:", error.message);
    }
    else if (error instanceof Error) {
        console.error("Error:", error.message);
    }
    else {
        console.error("An unexpected error occurred.");
    }
}
//# sourceMappingURL=errorHandler.js.map