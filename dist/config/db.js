"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
const dbConfig = {
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    ssl: {
        rejectUnauthorized: false
    }
};
console.log('Loaded DB config:', dbConfig);
const pool = new pg_1.Pool(dbConfig);
pool.connect()
    .then(() => console.log('PostgreSQL connected successfully'))
    .catch((err) => {
    console.error('Database connection error:', err.message);
    if (err.code === 'ECONNREFUSED') {
        console.error('Connection refused — check if PostgreSQL is running and port is correct.');
    }
    if (!dbConfig.user || !dbConfig.password || !dbConfig.database) {
        console.error('Missing DB credentials — check your .env file.');
    }
});
exports.default = pool;
