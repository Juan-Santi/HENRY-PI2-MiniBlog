-- API MiniBlog
-- HENRY - Proyecto Integrador M2
-- Script de creacion del modelo relacional

BEGIN;

-- Tabla de autores
CREATE TABLE authors (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL CHECK (name ~ '[^[:space:]]'),
    email TEXT NOT NULL UNIQUE CHECK (email ~ '[^[:space:]]'),
    bio TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabla de publicaciones
CREATE TABLE posts (
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    author_id INTEGER NOT NULL,
    title TEXT NOT NULL CHECK (title ~ '[^[:space:]]'),
    content TEXT NOT NULL CHECK (content ~ '[^[:space:]]'),
    published BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_posts_author
        FOREIGN KEY (author_id)
        REFERENCES authors(id)
        ON DELETE RESTRICT
);

-- Indice para consultas por autor
CREATE INDEX idx_posts_author_id
    ON posts(author_id);

COMMIT;