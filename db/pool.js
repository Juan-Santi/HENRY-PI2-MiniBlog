const { Pool } = require('pg');

const config = {
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000
};

if (process.env.DATABASE_URL) {
    config.connectionString = process.env.DATABASE_URL;
}

const pool = new Pool(config);

pool.on('error', (err) => {
    console.error(
        'Error inesperado en PostgreSQL:',
        err.code || 'ERROR_DB'
    );
});

module.exports = pool;
