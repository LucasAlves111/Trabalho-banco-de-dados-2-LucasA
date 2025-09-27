
export default {
  development: {
    client: "mysql2",
    connection: {
      host: "127.0.0.1",   
      user: "root",          
      password: "User-12910", 
      database: "LucasTrabalho02"    
    },
    migrations: {
      directory: "./src/database/migrations"
    },
    seeds: {
      directory: "./src/database/seeds"
    }
  }
}

