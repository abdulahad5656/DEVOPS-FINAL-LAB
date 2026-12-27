const request = require('supertest');
const app = require('./app');

describe('POST /stock', () => {
  test('returns remaining stock for valid input', async () => {
    const response = await request(app)
      .post('/stock')
      .send({ quantity: 50, sold: 20 });

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({
      quantity: 50,
      sold: 20,
      remaining: 30,
    });
  });

  test('returns HTTP 400 when sold exceeds quantity', async () => {
    const response = await request(app)
      .post('/stock')
      .send({ quantity: 10, sold: 15 });

    expect(response.statusCode).toBe(400);
    expect(response.body).toHaveProperty('error');
  });
});
