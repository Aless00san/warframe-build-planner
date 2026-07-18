export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly code: string;

  constructor(statusCode: number, code: string, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.name = 'ApiError';
  }
}

export const Errors = {
  notFound: (resource = 'Resource'): ApiError =>
    new ApiError(404, 'NOT_FOUND', `${resource} not found`),
  unauthorized: (message = 'Unauthorized'): ApiError => new ApiError(401, 'UNAUTHORIZED', message),
  forbidden: (message = 'Forbidden'): ApiError => new ApiError(403, 'FORBIDDEN', message),
  badRequest: (message = 'Bad request'): ApiError => new ApiError(400, 'BAD_REQUEST', message),
  conflict: (message = 'Conflict'): ApiError => new ApiError(409, 'CONFLICT', message),
} as const;
