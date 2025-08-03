require('dotenv').config();
const { Sequelize } = require('sequelize');
const sequelize = require('../models/db');
const User = require('../models/user');
const Unit = require('../models/unit');

async function testDatabaseConnection() {
  try {
    await sequelize.authenticate();
    console.log('Connection to PostgreSQL has been established successfully.');

    // Sync models (without altering tables)
    await sequelize.sync();

    // Create a new Unit
    const newUnit = await Unit.create({
      unitCode: 'TEST123',
      unitType: '1BR',
      rentAmount: 1000.00,
      occupancyStatus: 'vacant',
    });
    console.log('Created Unit:', newUnit.toJSON());

    // Create a new User linked to the Unit
    const newUser = await User.create({
      username: 'testuser',
      passwordHash: 'hashedpassword',
      role: 'tenant',
      phone: '1234567890',
      idNumber: 'ID12345',
      nextOfKin: 'Next of Kin',
      unitId: newUnit.id,
    });
    console.log('Created User:', newUser.toJSON());

    // Query the User with associated Unit
    const userWithUnit = await User.findOne({
      where: { id: newUser.id },
      include: [{ model: Unit, as: 'unit' }],
    });
    console.log('Queried User with Unit:', userWithUnit.toJSON());

    // Update the Unit occupancyStatus
    await newUnit.update({ occupancyStatus: 'occupied' });
    console.log('Updated Unit occupancyStatus to occupied');

    // Delete the test User and Unit
    await newUser.destroy();
    await newUnit.destroy();
    console.log('Deleted test User and Unit');

    console.log('Database connection and CRUD operations test completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error during database connection or CRUD operations test:', error);
    process.exit(1);
  }
}

testDatabaseConnection();
