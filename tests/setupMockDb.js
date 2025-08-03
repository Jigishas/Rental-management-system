const SequelizeMock = require('sequelize-mock');
const dbMock = new SequelizeMock();

const UserMock = dbMock.define('User', {
  id: 1,
  username: 'testuser',
  passwordHash: 'hashedpassword',
  role: 'user',
  phone: '1234567890',
  idNumber: 'ID12345',
  nextOfKin: 'Next of Kin',
});

module.exports = {
  dbMock,
  UserMock,
};
