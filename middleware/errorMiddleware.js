/**
 * Global error handling middleware
 * - Captures any errors thrown in routes or other middleware
 * - Ensures consistent error responses
 */
const handleErrorResponse = (error, req, res, next) => {
  const responseStatus = error.status || 500;

  // Use the error message from the thrown error
  const responseMessage = error.message;

  // Show stack trace only in development mode (helps debugging, but hides in production for security)
  const responseStack =
    process.env.NODE_ENV === 'development' ? error.stack : undefined;

  res.status(responseStatus).json({
    message: responseMessage,
    stack: responseStack,
  });
};

export default handleErrorResponse;
