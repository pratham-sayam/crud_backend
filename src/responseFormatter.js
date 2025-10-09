class ResponseFormatter {
  static success(data, message = 'Success') {
    return {
      status: 'success',
      message,
      data,
    };
  }

  static error(message = 'An error occurred', statusCode = 500) {
    return {
      status: 'error',
      statusCode,
      message,
    };
  }
}

module.exports = ResponseFormatter;
