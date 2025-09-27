export function response(message, data = null, error = false) {
  return {
    message,
    data,
    error
  };
}