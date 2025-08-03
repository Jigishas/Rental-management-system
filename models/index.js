const User = require('./user');
const Unit = require('./unit');

// Define associations here if needed
// For example, User (tenant) belongs to Unit
User.belongsTo(Unit, { foreignKey: 'unitId', as: 'unit' });
Unit.hasMany(User, { foreignKey: 'unitId', as: 'tenants' });

module.exports = {
  User,
  Unit,
};
