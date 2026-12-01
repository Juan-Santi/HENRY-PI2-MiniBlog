const store = require('../data/store');

function fail(status, message) {
    const error = new Error(message);
    error.status = status;
    throw error;
}

function getAll() {
    return store.posts;
}

function getById(id) {
    const post = store.posts.find(p => p.id === id);

    if (!post) {
        fail(404, 'Publicacion no encontrada');
    }

    return post;
}

function getByAuthorId(authorId) {
    const author = store.authors.find(
        a => a.id === authorId
    );

    if (!author) {
        fail(404, 'Autor no encontrado');
    }

    return store.posts
        .filter(p => p.author_id === authorId)
        .map(p => ({
            ...p,
            author: { ...author }
        }));
}

function validatePost(data) {
    const {
        author_id,
        title,
        content,
        published = false
    } = data || {};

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

    const authorExists = store.authors.some(
        a => a.id === author_id
    );

    if (!authorExists) {
        fail(400, 'El autor indicado no existe');
    }

    return {
        author_id,
        title: title.trim(),
        content: content.trim(),
        published
    };
}

function create(data) {
    const validData = validatePost(data);

    const post = {
        id: store.nextPostId++,
        ...validData,
        created_at: new Date().toISOString()
    };

    store.posts.push(post);

    return post;
}

function update(id, data) {
    const post = getById(id);
    const validData = validatePost(data);

    Object.assign(post, validData);

    return post;
}

function remove(id) {
    getById(id);

    const index = store.posts.findIndex(
        p => p.id === id
    );

    store.posts.splice(index, 1);
}

module.exports = {
    getAll,
    getById,
    getByAuthorId,
    create,
    update,
    remove
};