require('dotenv').config({ path: `env/.env.${process.env.NODE_ENV}` });

module.exports = {
  app: {
    env: process.env.NODE_ENV,
    port: process.env.PORT,
    accessTokenSecret: process.env.ACCESS_TOKEN_SECRET,
    dbName:process.env.DB_NAME,
    dbUsername: process.env.DB_USERNAME,
    dbPassword: process.env.DB_PASSWORD,
    dbHost:process.env.DB_HOST,
    dbPort:process.env.DB_PORT,    
    dbDialect: process.env.DB_DIALECT
  },
};