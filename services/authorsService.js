const store = require('../data/store');

function fail(status, message) {
    const error = new Error(message);
    error.status = status;
    throw error;
}

function getAll() {
    return store.authors;
}

function getById(id) {
    const author = store.authors.find(a => a.id === id);

    if (!author) {
        fail(404, 'Autor no encontrado');
    }

    return author;
}

function validateAuthor(data, id = null) {
    const { name, email, bio } = data || {};

    if (typeof name !== 'string' || !name.trim()) {
        fail(400, 'El nombre es obligatorio');
    }

    if (typeof email !== 'string' || !email.trim()) {
        fail(400, 'El email es obligatorio');
    }

    if (bio != null && typeof bio !== 'string') {
        fail(400, 'La biografia debe ser texto');
    }

    const duplicate = store.authors.some(
        a => a.email === email.trim() && a.id !== id
    );

    if (duplicate) {
        fail(400, 'El email ya existe');
    }

    return {
        name: name.trim(),
        email: email.trim(),
        bio: bio ?? null
    };
}

function create(data) {
    const validData = validateAuthor(data);

    const author = {
        id: store.nextAuthorId++,
        ...validData,
        created_at: new Date().toISOString()
    };

    store.authors.push(author);

    return author;
}

function update(id, data) {
    const author = getById(id);
    const validData = validateAuthor(data, id);

    Object.assign(author, validData);

    return author;
}

function remove(id) {
    getById(id);

    const hasPosts = store.posts.some(
        p => p.author_id === id
    );

    if (hasPosts) {
        fail(400, 'El autor tiene publicaciones asociadas');
    }

    const index = store.authors.findIndex(
        a => a.id === id
    );

    store.authors.splice(index, 1);
}

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};