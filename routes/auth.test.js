const request = require('supertest');
const { app } = require('../server');
const { User } = require('../models');
const { UserMock } = require('../tests/setupMockDb');

jest.mock('../models', () => ({
  User: require('../tests/setupMockDb').UserMock,
}));

beforeAll(async () => {
  // No need to sync real database when using mock
});

afterAll(async () => {
  // No need to close real database connection when using mock
});

describe('Auth Routes', () => {
  const userData = {
    username: 'testuser',
    password: 'testpassword',
    role: 'user',
    phone: '1234567890',
    idNumber: 'ID12345',
    nextOfKin: 'Next of Kin',
  };

  // Mock User.findOne to simulate duplicate username error on second register attempt
  let registerCallCount = 0;
  User.findOne = jest.fn(async ({ where }) => {
    if (where.username === userData.username) {
      registerCallCount++;
      if (registerCallCount > 1) {
        return userData; // Simulate existing user on second call
      }
      return null; // No user on first call
    }
    return null;
  });

  // Mock User.create to simulate user creation
  User.create = jest.fn(async (data) => {
    return { id: 1, ...data };
  });

  // Mock bcrypt.hash and bcrypt.compare
  const bcrypt = require('bcrypt');
  jest.spyOn(bcrypt, 'hash').mockImplementation(async (password) => 'hashedpassword');
  jest.spyOn(bcrypt, 'compare').mockImplementation(async (password, hash) => password === userData.password);

  // Mock jwt.sign
  const jwt = require('jsonwebtoken');
  jest.spyOn(jwt, 'sign').mockImplementation(() => 'mocktoken');

  test('POST /api/auth/register - success', async () => {
    registerCallCount = 0; // Reset count
    const res = await request(app)
      .post('/api/auth/register')
      .send(userData);
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('message', 'User registered successfully');
    expect(res.body).toHaveProperty('userId');
  });

  test('POST /api/auth/register - duplicate username', async () => {
    registerCallCount = 1; // Simulate user already exists
    const res = await request(app)
      .post('/api/auth/register')
      .send(userData);
    expect(res.statusCode).toBe(409);
    expect(res.body).toHaveProperty('message', 'Username already exists');
  });

  test('POST /api/auth/login - success', async () => {
    User.findOne.mockImplementationOnce(async ({ where }) => {
      if (where.username === userData.username) {
        return { ...userData, passwordHash: 'hashedpassword' };
      }
      return null;
    });
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: userData.username, password: userData.password });
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('token', 'mocktoken');
    expect(res.body).toHaveProperty('role', userData.role);
  });

  test('POST /api/auth/login - invalid username', async () => {
    User.findOne.mockImplementationOnce(async () => null);
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: 'wronguser', password: userData.password });
    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty('message', 'Invalid username or password');
  });

  test('POST /api/auth/login - invalid password', async () => {
    User.findOne.mockImplementationOnce(async ({ where }) => {
      if (where.username === userData.username) {
        return { ...userData, passwordHash: 'hashedpassword' };
      }
      return null;
    });
    jest.spyOn(bcrypt, 'compare').mockImplementationOnce(async () => false);
    const res = await request(app)
      .post('/api/auth/login')
      .send({ username: userData.username, password: 'wrongpassword' });
    expect(res.statusCode).toBe(401);
    expect(res.body).toHaveProperty('message', 'Invalid username or password');
  });
});
