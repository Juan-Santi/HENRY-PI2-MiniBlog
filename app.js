const express = require('express');
const authorsRouter = require('./routes/authors');

const postsRouter = require('./routes/posts');

const app = express();

app.use(express.json());

app.use('/authors', authorsRouter);

app.use('/posts', postsRouter);

// Manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({
        error: 'Ruta no encontrada'
    });
});

// Manejo global de errores
app.use((err, req, res, next) => {
    if (res.headersSent) {
        return next(err);
    }

    const status = err.status || 500;

    res.status(status).json({
        error: status >= 500
            ? 'Error interno del servidor'
            : err.message
    });
});

module.exports = app;
