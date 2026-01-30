const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const User = sequelize.define("profile", {
    // Model attributes are defined here
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
      // allowNull defaults to true
    },    
    userId: DataTypes.INTEGER,
  },{
    tableName: 'profile',
  });
  return User;
};
