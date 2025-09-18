export class ResponseHelper {
  static aggregate<T>(data: T[], page = 1, limit = 10, message = 'success', status = 200) {
    return {
      message,
      data,
      status,
      page,
      limit,
    };
  }
}
