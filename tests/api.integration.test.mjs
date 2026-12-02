import {
    describe,
    it,
    expect,
    vi,
    beforeAll,
    beforeEach,
    afterEach,
    afterAll
} from 'vitest';

import request from 'supertest';
import { randomUUID } from 'node:crypto';
import { createRequire } from 'node:module';
import { connectTestDatabase } from './setup.mjs';

const require = createRequire(import.meta.url);

let pool;
let api;
let emails;

beforeAll(async () => {
    pool = await connectTestDatabase();
    const app = require('../app');
    api = request(app);
});

beforeEach(() => {
    emails = [];
});

function authorData() {
    const email = `test-${randomUUID()}@example.com`;
    emails.push(email);

    return {
        name: 'Autor de prueba',
        email,
        bio: 'Prueba automatizada'
    };
}

async function createAuthor() {
    const data = authorData();

    const result = await pool.query(
        `INSERT INTO authors (name, email, bio)
         VALUES ($1, $2, $3)
         RETURNING *`,
        [data.name, data.email, data.bio]
    );

    return result.rows[0];
}

async function createPost(authorId) {
    const result = await pool.query(
        `INSERT INTO posts (author_id, title, content, published)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [authorId, 'Publicacion de prueba', 'Contenido', false]
    );

    return result.rows[0];
}

afterEach(async () => {
    if (!pool || !emails?.length) {
        return;
    }

    await pool.query(
        `DELETE FROM posts
         WHERE author_id IN (
             SELECT id FROM authors
             WHERE email = ANY($1::text[])
         )`,
        [emails]
    );

    await pool.query(
        'DELETE FROM authors WHERE email = ANY($1::text[])',
        [emails]
    );
});

afterAll(async () => {
    if (pool) {
        await pool.end();
    }
});

describe('API de autores', () => {
    it('GET /authors devuelve los autores', async () => {
        const author = await createAuthor();

        const response = await api.get('/authors')
            .expect(200);

        expect(response.body).toEqual(
            expect.arrayContaining([
                expect.objectContaining({ id: author.id })
            ])
        );
    });

    it('GET /authors/:id devuelve un autor', async () => {
        const author = await createAuthor();

        const response = await api.get(`/authors/${author.id}`)
            .expect(200);

        expect(response.body.email).toBe(author.email);
    });

    it('POST /authors crea un autor', async () => {
        const data = authorData();

        const response = await api.post('/authors')
            .send(data)
            .expect(201);

        expect(response.body.id).toBeGreaterThan(0);
        expect(response.body.email).toBe(data.email);

        const saved = await pool.query(
            'SELECT * FROM authors WHERE id = $1',
            [response.body.id]
        );

        expect(saved.rows[0].name).toBe(data.name);
    });

    it('PUT /authors/:id actualiza un autor', async () => {
        const author = await createAuthor();

        const response = await api.put(`/authors/${author.id}`)
            .send({
                name: 'Autor actualizado',
                email: author.email,
                bio: 'Biografia actualizada'
            })
            .expect(200);

        expect(response.body.name).toBe('Autor actualizado');

        const saved = await api.get(`/authors/${author.id}`)
            .expect(200);

        expect(saved.body.name).toBe('Autor actualizado');
    });

    it('DELETE /authors/:id elimina un autor', async () => {
        const author = await createAuthor();

        await api.delete(`/authors/${author.id}`)
            .expect(204);

        await api.get(`/authors/${author.id}`)
            .expect(404);
    });

    it('Rechaza un email duplicado', async () => {
        const author = await createAuthor();

        const response = await api.post('/authors')
            .send({
                name: 'Duplicado',
                email: author.email
            })
            .expect(400);

        expect(response.body.error).toBe('El email ya existe');
    });

    it('Rechaza un nombre vacio', async () => {
        const data = authorData();

        await api.post('/authors')
            .send({ ...data, name: '   ' })
            .expect(400);
    });

    it('Devuelve 404 para un autor inexistente', async () => {
        const author = await createAuthor();

        await pool.query(
            'DELETE FROM authors WHERE id = $1',
            [author.id]
        );

        const response = await api.get(`/authors/${author.id}`)
            .expect(404);

        expect(response.body.error).toBe('Autor no encontrado');
    });
});

describe('API de publicaciones', () => {
    it('GET /posts devuelve las publicaciones', async () => {
        const author = await createAuthor();
        const post = await createPost(author.id);

        const response = await api.get('/posts')
            .expect(200);

        expect(response.body).toEqual(
            expect.arrayContaining([
                expect.objectContaining({ id: post.id })
            ])
        );
    });

    it('GET /posts/:id devuelve una publicacion', async () => {
        const author = await createAuthor();
        const post = await createPost(author.id);

        const response = await api.get(`/posts/${post.id}`)
            .expect(200);

        expect(response.body.title).toBe(post.title);
    });

    it('POST /posts crea una publicacion', async () => {
        const author = await createAuthor();

        const response = await api.post('/posts')
            .send({
                author_id: author.id,
                title: 'Nueva publicacion',
                content: 'Contenido de prueba'
            })
            .expect(201);

        expect(response.body.author_id).toBe(author.id);
        expect(response.body.published).toBe(false);

        const saved = await pool.query(
            'SELECT * FROM posts WHERE id = $1',
            [response.body.id]
        );

        expect(saved.rows[0].title).toBe('Nueva publicacion');
    });

    it('PUT /posts/:id actualiza una publicacion', async () => {
        const author = await createAuthor();
        const post = await createPost(author.id);

        const response = await api.put(`/posts/${post.id}`)
            .send({
                author_id: author.id,
                title: 'Publicacion actualizada',
                content: 'Nuevo contenido',
                published: true
            })
            .expect(200);

        expect(response.body.title).toBe('Publicacion actualizada');
        expect(response.body.published).toBe(true);

        const saved = await api.get(`/posts/${post.id}`)
            .expect(200);

        expect(saved.body.published).toBe(true);
    });

    it('DELETE /posts/:id elimina una publicacion', async () => {
        const author = await createAuthor();
        const post = await createPost(author.id);

        await api.delete(`/posts/${post.id}`)
            .expect(204);

        await api.get(`/posts/${post.id}`)
            .expect(404);
    });

    it('GET /posts/author/:id devuelve la relacion', async () => {
        const author = await createAuthor();
        const post = await createPost(author.id);

        const response = await api.get(`/posts/author/${author.id}`)
            .expect(200);

        expect(response.body).toHaveLength(1);
        expect(response.body[0].id).toBe(post.id);
        expect(response.body[0].author.id).toBe(author.id);
        expect(response.body[0].author.name).toBe(author.name);
    });

    it('Devuelve un array vacio para un autor sin posts', async () => {
        const author = await createAuthor();

        const response = await api.get(`/posts/author/${author.id}`)
            .expect(200);

        expect(response.body).toEqual([]);
    });

    it('Rechaza publicaciones con autor inexistente', async () => {
        const author = await createAuthor();

        await pool.query(
            'DELETE FROM authors WHERE id = $1',
            [author.id]
        );

        await api.post('/posts')
            .send({
                author_id: author.id,
                title: 'Prueba',
                content: 'Contenido'
            })
            .expect(400);
    });

    it('Impide eliminar un autor con publicaciones', async () => {
        const author = await createAuthor();
        await createPost(author.id);

        await api.delete(`/authors/${author.id}`)
            .expect(400);

        await api.get(`/authors/${author.id}`)
            .expect(200);
    });

    it('Rechaza identificadores invalidos', async () => {
        const response = await api.get('/posts/1e0')
            .expect(400);

        expect(response.body.error).toBe('ID invalido');
    });
});

describe('Manejo global de errores', () => {
    it('Controla un JSON malformado', async () => {
        const response = await api.post('/authors')
            .set('Content-Type', 'application/json')
            .send('{"name":')
            .expect(400);

        expect(response.body).toEqual({
            error: 'JSON invalido'
        });
    });

    it('Protege la informacion interna ante un fallo', async () => {
        const spy = vi.spyOn(pool, 'query')
            .mockRejectedValueOnce(
                new Error('Detalle interno simulado')
            );

        try {
            const response = await api.get('/authors')
                .expect(500);

            expect(response.body).toEqual({
                error: 'Error interno del servidor'
            });
        } finally {
            spy.mockRestore();
        }
    });
});