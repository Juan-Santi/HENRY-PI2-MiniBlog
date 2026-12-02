const pool = require('../db/pool');

function fail(status, message) {
    const error = new Error(message);
    error.status = status;
    throw error;
}

async function getAll() {
    const result = await pool.query(
        'SELECT * FROM posts ORDER BY id'
    );

    return result.rows;
}

async function getById(id) {
    const result = await pool.query(
        'SELECT * FROM posts WHERE id = $1',
        [id]
    );

    if (result.rowCount === 0) {
        fail(404, 'Publicacion no encontrada');
    }

    return result.rows[0];
}

async function getByAuthorId(authorId) {
    const result = await pool.query(
        `SELECT p.*,
                a.id AS related_author_id,
                a.name AS author_name,
                a.email AS author_email,
                a.bio AS author_bio,
                a.created_at AS author_created_at
         FROM authors a
         LEFT JOIN posts p ON p.author_id = a.id
         WHERE a.id = $1
         ORDER BY p.id`,
        [authorId]
    );

    if (result.rowCount === 0) {
        fail(404, 'Autor no encontrado');
    }

    if (result.rows[0].id === null) {
        return [];
    }

    return result.rows.map(row => {
        const {
            related_author_id,
            author_name,
            author_email,
            author_bio,
            author_created_at,
            ...post
        } = row;

        return {
            ...post,
            author: {
                id: related_author_id,
                name: author_name,
                email: author_email,
                bio: author_bio,
                created_at: author_created_at
            }
        };
    });
}

function validatePost(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        fail(400, 'El cuerpo debe ser un objeto JSON');
    }

    const {
        author_id,
        title,
        content,
        published = false
    } = data;

    if (!Number.isInteger(author_id) ||
        author_id <= 0 ||
        author_id > 2147483647) {
        fail(400, 'El author_id es invalido');
    }

    if (typeof title !== 'string' || !title.trim()) {
        fail(400, 'El titulo es obligatorio');
    }

    if (typeof content !== 'string' || !content.trim()) {
        fail(400, 'El contenido es obligatorio');
    }

    if (typeof published !== 'boolean') {
        fail(400, 'Published debe ser booleano');
    }

    if (title.includes('\0') || content.includes('\0')) {
        fail(400, 'El texto contiene caracteres invalidos');
    }

    return {
        author_id,
        title: title.trim(),
        content: content.trim(),
        published
    };
}

async function create(data) {
    const validData = validatePost(data);

    try {
        const result = await pool.query(
            `INSERT INTO posts
                (author_id, title, content, published)
             VALUES ($1, $2, $3, $4)
             RETURNING *`,
            [
                validData.author_id,
                validData.title,
                validData.content,
                validData.published
            ]
        );

        return result.rows[0];
    } catch (err) {
        if (err.code === '23503') {
            fail(400, 'El autor indicado no existe');
        }

        throw err;
    }
}

async function update(id, data) {
    await getById(id);

    const validData = validatePost(data);

    try {
        const result = await pool.query(
            `UPDATE posts
             SET author_id = $1,
                 title = $2,
                 content = $3,
                 published = $4
             WHERE id = $5
             RETURNING *`,
            [
                validData.author_id,
                validData.title,
                validData.content,
                validData.published,
                id
            ]
        );

        if (result.rowCount === 0) {
            fail(404, 'Publicacion no encontrada');
        }

        return result.rows[0];
    } catch (err) {
        if (err.code === '23503') {
            fail(400, 'El autor indicado no existe');
        }

        throw err;
    }
}

async function remove(id) {
    const result = await pool.query(
        'DELETE FROM posts WHERE id = $1',
        [id]
    );

    if (result.rowCount === 0) {
        fail(404, 'Publicacion no encontrada');
    }
}

module.exports = {
    getAll,
    getById,
    getByAuthorId,
    create,
    update,
    remove
};
