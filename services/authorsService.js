const pool = require('../db/pool');

function fail(status, message) {
    const error = new Error(message);
    error.status = status;
    throw error;
}

async function getAll() {
    const result = await pool.query(
        'SELECT * FROM authors ORDER BY id'
    );

    return result.rows;
}

async function getById(id) {
    const result = await pool.query(
        'SELECT * FROM authors WHERE id = $1',
        [id]
    );

    if (result.rowCount === 0) {
        fail(404, 'Autor no encontrado');
    }

    return result.rows[0];
}

function validateAuthor(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        fail(400, 'El cuerpo debe ser un objeto JSON');
    }

    const { name, email, bio } = data;

    if (typeof name !== 'string' || !name.trim()) {
        fail(400, 'El nombre es obligatorio');
    }

    if (typeof email !== 'string' || !email.trim()) {
        fail(400, 'El email es obligatorio');
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        fail(400, 'El formato del email es invalido');
    }

    if (bio != null && typeof bio !== 'string') {
        fail(400, 'La biografia debe ser texto');
    }

    if (
        [name, email, bio].some(
            value => typeof value === 'string' && value.includes('\0')
        )
    ) {
        fail(400, 'El texto contiene caracteres invalidos');
    }

    return {
        name: name.trim(),
        email: email.trim(),
        bio: bio ?? null
    };
}

async function create(data) {
    const validData = validateAuthor(data);

    try {
        const result = await pool.query(
            `INSERT INTO authors (name, email, bio)
             VALUES ($1, $2, $3)
             RETURNING *`,
            [validData.name, validData.email, validData.bio]
        );

        return result.rows[0];
    } catch (err) {
        if (err.code === '23505') {
            fail(400, 'El email ya existe');
        }

        throw err;
    }
}

async function update(id, data) {
    await getById(id);

    const validData = validateAuthor(data);

    try {
        const result = await pool.query(
            `UPDATE authors
             SET name = $1, email = $2, bio = $3
             WHERE id = $4
             RETURNING *`,
            [validData.name, validData.email, validData.bio, id]
        );

        if (result.rowCount === 0) {
            fail(404, 'Autor no encontrado');
        }

        return result.rows[0];
    } catch (err) {
        if (err.code === '23505') {
            fail(400, 'El email ya existe');
        }

        throw err;
    }
}

async function remove(id) {
    try {
        const result = await pool.query(
            'DELETE FROM authors WHERE id = $1',
            [id]
        );

        if (result.rowCount === 0) {
            fail(404, 'Autor no encontrado');
        }
    } catch (err) {
        if (err.code === '23503' || err.code === '23001') {
            fail(400, 'El autor tiene publicaciones asociadas');
        }

        throw err;
    }
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};
