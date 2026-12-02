import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

export async function connectTestDatabase() {
    if (
        process.env.PGDATABASE !== 'miniblog_test' ||
        process.env.PGHOST !== 'localhost' ||
        process.env.DATABASE_URL
    ) {
        throw new Error('Configuracion de pruebas insegura');
    }

    const pool = require('../db/pool');

    try {
        const result = await pool.query(
            'SELECT current_database() AS database'
        );

        if (result.rows[0].database !== 'miniblog_test') {
            throw new Error('Base de datos incorrecta');
        }

        console.log('Base de pruebas verificada: miniblog_test');

        return pool;
    } catch (error) {
        await pool.end();
        throw error;
    }
}