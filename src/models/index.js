const { Sequelize } = require("sequelize");
//const fs = require("fs");
//const path = require("path");
const config = require("../../config/envConfig");

//const certPath = path.join(__dirname, "../..", "cert", "postgre-ca-main.crt");

const { dbName, dbUsername, dbPassword, dbHost, dbPort, dbDialect } = config.app;

const sequelize = new Sequelize(dbName, dbUsername, dbPassword, {
  host: dbHost,
  port: dbPort,
  dialect: dbDialect,
  dialectOptions: {
    ssl: {
      require: true, // Enforce SSL
      rejectUnauthorized: true,
      //ca: fs.readFileSync(certPath),
    },
  },
  logging: false, // Optional: disable logging of SQL queries
});

try {
  sequelize.authenticate();
  console.log("Connection has been established successfully.");
} catch (error) {
  console.error("ERRRRRR: Unable to connect to the database:", error);
}

sequelize.sync({ force: false });

const db = {};
db.sequelize = sequelize;

db.Role = require("./roleModel")(sequelize);
db.User = require("./userModel")(sequelize);
db.Profile = require("./profileModel")(sequelize);

// one to one relationship
db.Role.hasOne(db.User, {
  foreignKey: "roleId",
});
db.User.belongsTo(db.Role);

db.User.hasOne(db.Profile, {
  foreignKey: "userId",
});
db.Profile.belongsTo(db.User);

module.exports = db;
