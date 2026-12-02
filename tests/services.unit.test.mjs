import {
    describe,
    it,
    expect,
    vi,
    beforeEach,
    afterEach,
    afterAll
} from 'vitest';

import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const pool = require('../db/pool');
const authorsService = require('../services/authorsService');
const postsService = require('../services/postsService');

let query;

beforeEach(() => {
    query = vi.spyOn(pool, 'query').mockRejectedValue(
        new Error('Consulta no simulada')
    );
});

afterEach(() => {
    vi.restoreAllMocks();
});

afterAll(async () => {
    await pool.end();
});

describe('Servicio de autores', () => {
    it('Recupera los autores', async () => {
        const authors = [
            {
                id: 1,
                name: 'Autor de prueba',
                email: 'autor@example.com'
            }
        ];

        query.mockResolvedValue({
            rows: authors,
            rowCount: 1
        });

        expect(await authorsService.getAll()).toEqual(authors);
        expect(query).toHaveBeenCalledTimes(1);
    });

    it('Rechaza un nombre vacio', async () => {
        await expect(authorsService.create({
            name: '   ',
            email: 'autor@example.com'
        })).rejects.toMatchObject({ status: 400 });

        expect(query).not.toHaveBeenCalled();
    });

    it('Rechaza un email invalido', async () => {
        await expect(authorsService.create({
            name: 'Autor',
            email: 'correo-invalido'
        })).rejects.toMatchObject({ status: 400 });

        expect(query).not.toHaveBeenCalled();
    });

    it('Devuelve 404 para un autor inexistente', async () => {
        query.mockResolvedValue({
            rows: [],
            rowCount: 0
        });

        await expect(authorsService.getById(999))
            .rejects.toMatchObject({ status: 404 });
    });
});

describe('Servicio de publicaciones', () => {
    it('Recupera las publicaciones', async () => {
        const posts = [
            {
                id: 1,
                author_id: 1,
                title: 'Publicacion de prueba'
            }
        ];

        query.mockResolvedValue({
            rows: posts,
            rowCount: 1
        });

        expect(await postsService.getAll()).toEqual(posts);
        expect(query).toHaveBeenCalledTimes(1);
    });

    it('Rechaza un author_id invalido', async () => {
        await expect(postsService.create({
            author_id: '1',
            title: 'Prueba',
            content: 'Contenido'
        })).rejects.toMatchObject({ status: 400 });

        expect(query).not.toHaveBeenCalled();
    });

    it('Rechaza un published no booleano', async () => {
        await expect(postsService.create({
            author_id: 1,
            title: 'Prueba',
            content: 'Contenido',
            published: 'true'
        })).rejects.toMatchObject({ status: 400 });

        expect(query).not.toHaveBeenCalled();
    });

    it('Devuelve 404 para una publicacion inexistente', async () => {
        query.mockResolvedValue({
            rows: [],
            rowCount: 0
        });

        await expect(postsService.getById(999))
            .rejects.toMatchObject({ status: 404 });
    });
});

describe('Compatibilidad PostgreSQL 17 y 18', () => {

    it('Controla SQLSTATE 23503 de PostgreSQL 17', async () => {
        query.mockRejectedValueOnce(
            Object.assign(new Error('Foreign key violation'), {
                code: '23503'
            })
        );

        await expect(authorsService.remove(1))
            .rejects.toMatchObject({
                status: 400,
                message: 'El autor tiene publicaciones asociadas'
            });
    });

    it('Controla SQLSTATE 23001 de PostgreSQL 18', async () => {
        query.mockRejectedValueOnce(
            Object.assign(new Error('Restrict violation'), {
                code: '23001'
            })
        );

        await expect(authorsService.remove(1))
            .rejects.toMatchObject({
                status: 400,
                message: 'El autor tiene publicaciones asociadas'
            });
    });

});
