const express = require('express');
const service = require('../services/authorsService');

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

// GET /authors
router.get('/', async (req, res) => {
    const authors = await service.getAll();
    res.status(200).json(authors);
});

// GET /authors/:id
router.get('/:id', async (req, res) => {
    const author = await service.getById(parseId(req.params.id));
    res.status(200).json(author);
});

// POST /authors
router.post('/', async (req, res) => {
    const author = await service.create(req.body);
    res.status(201).json(author);
});

// PUT /authors/:id
router.put('/:id', async (req, res) => {
    const author = await service.update(
        parseId(req.params.id),
        req.body
    );

    res.status(200).json(author);
});

// DELETE /authors/:id
router.delete('/:id', async (req, res) => {
    await service.remove(parseId(req.params.id));
    res.status(204).end();
});

module.exports = router;