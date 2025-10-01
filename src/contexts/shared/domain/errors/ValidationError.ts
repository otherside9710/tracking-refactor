export interface ValidationErrorResponse {
  validation: boolean;
  message: string;
}

export interface ErrorWithValidation extends Error {
  validation?: boolean;
}

export function isValidationError(
  error: unknown,
): error is ErrorWithValidation {
  return error instanceof Error && 'validation' in error;
}
