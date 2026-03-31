const request = require('supertest'); // Library to make fake HTTP requests
const app = require('../index');       // Import our app

describe('API Tests', () => {

  // Test 1: Does the homepage return the right response?
  it('GET / returns hello message', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);        // 200 = success
    expect(res.body.status).toBe('ok');      // Check the JSON content
  });

  // Test 2: Does the health check work?
  it('GET /health returns healthy', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('healthy');
  });

});