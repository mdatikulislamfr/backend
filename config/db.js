const knex = require("knex");
const env = require("dotenv");
env.config();

const { DB_CONNECTION, DB_PORT, DB_DATABASE, DB_HOST, DB_USERNAME, DB_PASSWORD } = process.env;
const database = knex({
    client: "mysql2",
    connection: {
        host: DB_HOST,
        database: DB_DATABASE,
        user: DB_USERNAME,
        password: DB_PASSWORD
    }
})

module.exports = database;