class ApiError extends Error {
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        this.name = 'ApiError';
        // Mantém o rastro de pilha correto para onde o erro foi disparado
        Error.captureStackTrace(this, this.constructor);
    }
}

module.exports = ApiError;