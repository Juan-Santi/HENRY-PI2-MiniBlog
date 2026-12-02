const express = require('express');
const service = require('../services/postsService');

const router = express.Router();

function parseId(value) {
    const id = Number(value);

    if (
        typeof value !== 'string' ||
        value.length === 0 ||
        /[^0-9]/.test(value) ||
        !Number.isInteger(id) ||
        id <= 0 ||
        id > 2147483647
    ) {
        const error = new Error('ID invalido');
        error.status = 400;
        throw error;
    }

    return id;
}

// GET /posts
router.get('/', async (req, res) => {
    const posts = await service.getAll();
    res.status(200).json(posts);
});

// GET /posts/author/:authorId
router.get('/author/:authorId', async (req, res) => {
    const posts = await service.getByAuthorId(
        parseId(req.params.authorId)
    );

    res.status(200).json(posts);
});

// GET /posts/:id
router.get('/:id', async (req, res) => {
    const post = await service.getById(parseId(req.params.id));
    res.status(200).json(post);
});

// POST /posts
router.post('/', async (req, res) => {
    const post = await service.create(req.body);
    res.status(201).json(post);
});

// PUT /posts/:id
router.put('/:id', async (req, res) => {
    const post = await service.update(
        parseId(req.params.id),
        req.body
    );

    res.status(200).json(post);
});

// DELETE /posts/:id
router.delete('/:id', async (req, res) => {
    await service.remove(parseId(req.params.id));
    res.status(204).end();
});

module.exports = router;