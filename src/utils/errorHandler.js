/**
 * Error Handling Utilities
 * Centralized error handling and logging
 */

/**
 * Log error to console and optionally send to error tracking service
 * @param {Error} error - The error object
 * @param {string} context - Context where error occurred
 */
export function logError(error, context = '') {
  const errorMessage = `[Error ${context ? `in ${context}` : ''}]: ${error.message}`

  if (import.meta.env.DEV) {
    console.error(errorMessage, error)
  } else {
    // In production, send to error tracking service
    // Example: Sentry.captureException(error)
    console.error(errorMessage)
  }
}

/**
 * Handle async errors with try-catch wrapper
 * @param {Function} fn - Async function to wrap
 * @param {string} context - Context for error logging
 * @returns {Function} Wrapped function
 */
export function asyncHandler(fn, context = '') {
  return async (...args) => {
    try {
      return await fn(...args)
    } catch (error) {
      logError(error, context)
      throw error
    }
  }
}

/**
 * Display user-friendly error message
 * @param {Error} error - The error object
 * @returns {string} User-friendly error message
 */
export function getUserFriendlyMessage(error) {
  const errorMessages = {
    NetworkError: 'Unable to connect. Please check your internet connection.',
    ValidationError: 'Please check your input and try again.',
    NotFoundError: 'The requested resource was not found.',
    UnauthorizedError: 'You need to log in to access this resource.',
    ServerError: 'Something went wrong on our end. Please try again later.',
  }

  return errorMessages[error.name] || 'An unexpected error occurred. Please try again.'
}
