const path = require('path');

module.exports = {
  development: {
    client: 'pg',
    connection: {
      host: '127.0.0.1', // ou 'localhost'
      user: 'postgres',
      password: 'postgres',
      database: 'moodly_db',
      port: 5432,
    },
    migrations: {
      directory: path.join(__dirname, 'migrations'),
      extension: 'js',
    },
    seeds: {
      directory: path.join(__dirname, 'seeds'),
    },
  },
};
