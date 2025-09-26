// knexfile.js
export default {
  development: {
    client: "mysql2",
    connection: {
      host: "127.0.0.1",     // your DB host
      user: "root",          // your DB user
      password: "User-12910", // your DB password
      database: "LucasTrabalho02"    // the DB you created
    },
    migrations: {
      directory: "./src/database/migrations"
    },
    seeds: {
      directory: "./src/database/seeds"
    }
  }
}

