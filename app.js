const express = require('express');

const swaggerUi = require('swagger-ui-express');
const openapi = require('./documentacion/openapi.json');

const authorsRouter = require('./routes/authors');

const postsRouter = require('./routes/posts');

const app = express();

app.use(express.json());

app.use('/authors', authorsRouter);

app.use('/posts', postsRouter);

// Documentacion OpenAPI y Swagger UI
app.get('/openapi.json', (req, res) => {
    res.json(openapi);
});

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(openapi));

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

    const code = err.status ?? err.statusCode;

    const status = Number.isInteger(code) &&
        code >= 400 && code <= 599
        ? code
        : 500;

    let message = 'Solicitud invalida';

    if (status >= 500) {
        message = 'Error interno del servidor';
    } else if (err.type === 'entity.parse.failed') {
        message = 'JSON invalido';
    } else if (status === 413) {
        message = 'El cuerpo de la solicitud es demasiado grande';
    } else if (status === 415) {
        message = 'Formato o codificacion no soportados';
    } else if (err instanceof URIError) {
        message = 'URL invalida';
    } else if (!err.type && err.expose !== false) {
        message = err.message;
    }

    res.status(status).json({
        error: message
    });
});

module.exports = app;
