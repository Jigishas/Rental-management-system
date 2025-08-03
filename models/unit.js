const { DataTypes } = require('sequelize');
const sequelize = require('./db');

const Unit = sequelize.define('Unit', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  unitCode: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false,
  },
  unitType: {
    type: DataTypes.ENUM('Studio', '1BR', '2BR', '3BR'),
    allowNull: false,
  },
  rentAmount: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false,
  },
  occupancyStatus: {
    type: DataTypes.ENUM('occupied', 'vacant'),
    allowNull: false,
    defaultValue: 'vacant',
  },
}, {
  tableName: 'units',
  timestamps: true,
});

module.exports = Unit;
