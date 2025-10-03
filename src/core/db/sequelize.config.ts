interface DataBase {
  dialect: string;
  host: string;
  port: string;
  username: string;
  dialectOptions: any;
  password: string;
  database: string;
  timezone: string;
  pool: any;
}

export interface Configuration {
  port: string;
  sequelize: DataBase;
}

export default (config): Configuration => ({
  port: config.get('app.port'),
  sequelize: {
    dialect: 'mysql',
    host: config.get('db.host'),
    port: config.get('db.port'),
    username: config.get('db.username'),
    password: config.get('db.password'),
    database: config.get('db.database'),
    dialectOptions: {
      // useUTC: false, // for reading from database
      decimalNumbers: true,
      dateStrings: true,
      typeCast: function (field, next) {
        // for reading from database
        if (field.type === 'DATETIME') {
          return field.string();
        }
        return next();
      },
    },
    timezone: '+07:00',
    pool: {
      max: 5, // Maximum number of connections in the pool
      min: 0, // Minimum number of connections in the pool
      acquire: 30000, // The maximum time (in milliseconds) that a connection can be acquired from the pool
      idle: 10000, // The maximum time (in milliseconds) that a connection can be idle before being released
    },
  },
});
