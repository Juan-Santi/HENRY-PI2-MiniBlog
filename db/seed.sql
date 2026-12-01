-- API MiniBlog
-- HENRY - Proyecto Integrador M2
-- Script de datos iniciales

BEGIN;

-- Autores iniciales
INSERT INTO authors (name, email, bio)
VALUES
    (
        'Ana Torres',
        'ana@example.com',
        'Desarrolladora y escritora de tecnologia.'
    ),
    (
        'Carlos Mendoza',
        'carlos@example.com',
        'Autor especializado en desarrollo web.'
    ),
    (
        'Laura Ruiz',
        'laura@example.com',
        NULL
    );

    --Publicaciones iniciales
    INSERT INTO posts (author_id, title, content, published)
    SELECT
        a.id,
        p.title,
        p.content,
        p.published
    FROM (
        VALUES
            (
                'ana@example.com',
                'Introduccion a node.js',
                'Conceptos fundamentales de Node.js.',
                TRUE
            ),
            (
                'ana@example.com',
                'Primeros pasos con Express',
                'Creacion de una API REST utilizando Express.',
                FALSE
            ),
            (
                'carlos@example.com',
                'Fundamentos de PostgreSQL',
                'Introduccion a las bases de datos relacionales.',
                TRUE
            )
) AS p(email, title, content, published)
INNER JOIN authors AS a
    ON a.email = p.email;

    COMMIT;