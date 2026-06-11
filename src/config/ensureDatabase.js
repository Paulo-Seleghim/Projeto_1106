const { Client } = require('pg');
require('dotenv').config();
async function ensureDatabase() {
    const dbName = process.env.DB_NAME || 'db_em';
    const client = new Client({
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_MAINTENANCE_NAME || 'postgres'
    });
    try {
        await client.connect();
        const res = await client.query(`SELECT 1 FROM pg_database WHERE datname = '${dbName}'`);
        if (res.rowCount === 0) {
            await client.query(`CREATE DATABASE ${dbName}`);
            console.log(`[Database] Banco ${dbName} criado.`);
        }
    } catch (e) {
        console.error(e.message);
        throw e;
    } finally {
        await client.end();
    }
}
module.exports = ensureDatabase;