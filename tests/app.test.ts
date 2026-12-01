import { describe, it, expect } from 'vitest';
import supertest from 'supertest';
import { app } from '../src/app.js';

const request = supertest(app);

// ============================================================
// Health endpoint — example provided, do not modify
// ============================================================
describe('GET /health', () => {
  it('should return 200 OK', async () => {
    const res = await request.get('/health');
    expect(res.statusCode).toEqual(200);
  });
});

// ============================================================
// Add endpoint
// ============================================================
describe('GET /api/v1/add', () => {
  it('should return the sum of two numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 15 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '-10', b: '-5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -15 });
  });

  it('should handle decimal numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: '1.5', b: '2.25' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 3.75 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/add').query({ a: '10' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if both operands are missing', async () => {
    const res = await request.get('/api/v1/add');
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if an operand is empty', async () => {
    const res = await request.get('/api/v1/add').query({ a: '', b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/add').query({ a: 'foo', b: '2' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if an operand is only partly numeric', async () => {
    const res = await request.get('/api/v1/add').query({ a: '12abc', b: '2' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// Subtract endpoint
// ============================================================
describe('GET /api/v1/subtract', () => {
  it('should return the difference of two numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 5 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '-10', b: '-5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -5 });
  });

  it('should return a negative result when b is larger than a', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '3', b: '8' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -5 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/subtract').query({ b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/subtract').query({ a: '10', b: 'bar' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// Multiply endpoint
// ============================================================
describe('GET /api/v1/multiply', () => {
  it('should return the product of two numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 50 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '-10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -50 });
  });

  it('should return a positive result for two negative numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '-4', b: '-3' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 12 });
  });

  it('should return 0 when multiplying by zero', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '7', b: '0' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 0 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: '10' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/multiply').query({ a: 'abc', b: 'xyz' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});

// ============================================================
// Divide endpoint
// ============================================================
describe('GET /api/v1/divide', () => {
  it('should return the quotient of two numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 2 });
  });

  it('should return a decimal quotient', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '7', b: '2' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 3.5 });
  });

  it('should handle negative numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '-10', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: -2 });
  });

  it('should return 0 when a is 0', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '0', b: '5' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toEqual({ result: 0 });
  });

  it('should return 400 if operands are missing', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 if operands are not numbers', async () => {
    const res = await request.get('/api/v1/divide').query({ a: 'foo', b: '5' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });

  it('should return 400 when b is 0 (division by zero)', async () => {
    const res = await request.get('/api/v1/divide').query({ a: '10', b: '0' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Division by zero' });
  });

  it('should report invalid operands before division by zero', async () => {
    const res = await request.get('/api/v1/divide').query({ a: 'foo', b: '0' });
    expect(res.statusCode).toEqual(400);
    expect(res.body).toEqual({ error: 'Invalid operands' });
  });
});
