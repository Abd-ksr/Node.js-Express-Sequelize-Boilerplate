const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
  const Role = sequelize.define("role", {
    // Model attributes are defined here
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    desc: {
        type: DataTypes.TEXT
      },
      
  },{
    tableName: 'roles',
  },);
  return Role;
};
