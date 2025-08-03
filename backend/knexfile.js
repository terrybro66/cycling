module.exports = {
  development: {
    client: 'pg',
    connection: {
      host: process.env.PGHOST || 'db',
      user: process.env.PGUSER || 'cycling',
      password: process.env.PGPASSWORD || 'cycling',
      database: process.env.PGDATABASE || 'cycling',
      port: process.env.PGPORT || 5432
    },
    migrations: {
      directory: './migrations'
    },
    seeds: {
      directory: './seeds'
    }
  }
};
