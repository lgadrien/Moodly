// C:\Users\adri1\Desktop\Moodly\db\db-migration\knexfile.cjs
const path = require('path');

module.exports = {
  development: {
    client: 'pg',
    connection: {
      host: '127.0.0.1',  // ou 'localhost'
      port: 5432,
      user: 'postgres',
      password: 'postgres',
      database: 'moodly_db',
    },
    migrations: {
      directory: path.resolve(__dirname, 'migrations'),
      extension: 'js',
    },
  },
};
