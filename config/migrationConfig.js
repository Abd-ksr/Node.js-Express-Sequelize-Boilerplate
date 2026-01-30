const config = require('./envConfig');
//const fs = require('fs');
//const path = require('path');

//const certPath = path.join(__dirname, '..', 'cert', 'postgre-ca-main.crt');

module.exports = {
  development: {
    username: config.app.dbUsername,
    password: config.app.dbPassword,
    database: config.app.dbName,
    host: config.app.dbHost,
    port: config.app.dbPort, // e.g., 5432
    dialect: config.app.dbDialect,
    dialectOptions: {
      ssl: {
        require: true, // Enforce SSL
        rejectUnauthorized: true,
        //ca: fs.readFileSync(certPath),        
      }, 
    },
  },
  // for production and test, we can set up similar configurations using environment variables 
  // but its not necessary since database credentioals automatically change using dotenv
};