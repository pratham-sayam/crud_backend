const ResponseFormatter = require('../src/responseFormatter');

describe('ResponseFormatter', () => {
  it('should format success responses correctly', () => {
    const res = ResponseFormatter.success({ id: 1 }, 'Created');
    expect(res.status).toBe('success');
    expect(res.message).toBe('Created');
    expect(res.data.id).toBe(1);
  });

  it('should format error responses correctly', () => {
    const res = ResponseFormatter.error('Not Found', 404);
    expect(res.status).toBe('error');
    expect(res.statusCode).toBe(404);
    expect(res.message).toBe('Not Found');
  });
});
