const createdAt = new Date().toISOString();

const authors = [
    {
        id: 1,
        name: 'Ana Torres',
        email: 'ana@example.com',
        bio: 'Desarrolladora y escritora de tecnologia.',
        created_at: createdAt
    },
    {
        id: 2,
        name: 'Carlos Mendoza',
        email: 'carlos@example.com',
        bio: 'Autor especializado en desarrollo web.',
        created_at: createdAt
    },
    {
        id: 3,
        name: 'Laura Ruiz',
        email: 'laura@example.com',
        bio: null,
        created_at: createdAt
    }
];

const posts = [
    {
        id: 1,
        author_id: 1,
        title: 'Primeros pasos con Express',
        content: 'Creacion de una API REST utilizando Express.',
        published: false,
        created_at: createdAt
    },
    {
        id: 2,
        author_id: 1,
        title: 'Introduccion a node.js',
        content: 'Conceptos fundamentales de Node.js.',
        published: true,
        created_at: createdAt
    },
    {
        id: 3,
        author_id: 2,
        title: 'Fundamentos de PostgreSQL',
        content: 'Introduccion a las bases de datos relacionales.',
        published: true,
        created_at: createdAt
    }
];

module.exports = {
    authors,
    posts,
    nextAuthorId: 4,
    nextPostId: 4
};