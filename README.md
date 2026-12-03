API MiniBlog — HENRY PI2
Proyecto Integrador del Módulo 2 de Full Stack Development de HENRY. API REST académica para gestionar autores y publicaciones de un miniblog mediante Node.js, Express y PostgreSQL.
Estado del proyecto
API desplegada en Railway y verificada el 2 de diciembre de 2026. El repositorio conserva el historial de desarrollo, las pruebas automatizadas y las evidencias de cada etapa.
- Repositorio: HENRY-PI2-MiniBlog.
- API pública (autores): https://henry-pi2-miniblog-production.up.railway.app/authors
- Publicaciones: https://henry-pi2-miniblog-production.up.railway.app/posts
- Swagger UI: https://henry-pi2-miniblog-production.up.railway.app/api-docs/
- OpenAPI JSON: https://henry-pi2-miniblog-production.up.railway.app/openapi.json
- Resultados verificados: 11 operaciones REST comprobadas en Railway y 30/30 pruebas automatizadas aprobadas en el entorno local y en una copia recién clonada.
El repositorio es público y permite consultar el código fuente, la documentación, las evidencias y el historial de commits sin autorización previa. La disponibilidad de la API depende del servicio y del crédito o plan vigente de Railway.; su acceso requiere autorización del propietario. La disponibilidad de la API depende del servicio y del crédito o plan vigente de Railway.
Objetivo y alcance
Implementar operaciones CRUD persistentes, una relación de uno a muchos entre autores y publicaciones, validaciones de entrada, manejo centralizado de errores, pruebas automatizadas y documentación OpenAPI. La API ofrece once operaciones REST. No incluye frontend, autenticación ni el extra credit de comentarios.
Tecnologías y requisitos
- Node.js (entorno verificado: v26.13.1) y npm.
- Express 5.3.0 y módulos CommonJS.
- PostgreSQL 17.12 en el entorno local y PostgreSQL 18.7 en Railway; pg 8.23.1.
- Vitest 5.1.2 y Supertest 7.3.2.
- OpenAPI 3.0.3 y Swagger UI Express.
- Git y un cliente PostgreSQL, como pgAdmin 4 o psql.
Las versiones exactas de las dependencias instaladas se registran en package-lock.json. Se recomienda utilizar el entorno de Node.js verificado para reproducir las pruebas.
Arquitectura
.
├── app.js                         # Express, rutas, documentación y errores
├── server.js                      # Inicio del servidor HTTP
├── db/
│   ├── pool.js                    # Pool de conexiones PostgreSQL
│   ├── setup.sql                  # Modelo relacional
│   └── seed.sql                   # Datos iniciales
├── routes/
│   ├── authors.js
│   └── posts.js
├── services/
│   ├── authorsService.js
│   └── postsService.js
├── tests/
│   ├── setup.mjs
│   ├── services.unit.test.mjs
│   └── api.integration.test.mjs
├── documentacion/
│   ├── openapi.json
│   ├── uso-ia.md
│   └── evidencias/
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
Flujo: cliente HTTP → rutas Express → servicios → Pool de pg → PostgreSQL. Los servicios encapsulan las validaciones y las consultas SQL parametrizadas. app.js exporta la aplicación sin iniciar un puerto, lo que permite probarla con Supertest.
Modelo de datos
Tabla	Campo	Tipo / restricciones
authors	id	INTEGER, identidad, PK
authors	name	TEXT, NOT NULL, no vacío
authors	email	TEXT, NOT NULL, UNIQUE, no vacío
authors	bio	TEXT, admite NULL
authors	created_at	TIMESTAMPTZ, NOT NULL, DEFAULT NOW()
posts	id	INTEGER, identidad, PK
posts	author_id	INTEGER, NOT NULL, FK a authors.id
posts	title	TEXT, NOT NULL, no vacío
posts	content	TEXT, NOT NULL, no vacío
posts	published	BOOLEAN, NOT NULL, DEFAULT FALSE
posts	created_at	TIMESTAMPTZ, NOT NULL, DEFAULT NOW()


Relación 1:N: un autor puede tener varias publicaciones; cada publicación pertenece a un autor existente. La clave foránea utiliza ON DELETE RESTRICT, por lo que no se elimina un autor mientras tenga publicaciones asociadas. El índice idx_posts_author_id facilita las consultas por autor.
Instalación y ejecución local
1. Obtener el proyecto e instalar dependencias
Con acceso autorizado al repositorio de GitHub, ejecutar:
git clone https://github.com/Juan-Santi/HENRY-PI2-MiniBlog.git
cd HENRY-PI2-MiniBlog
npm ci
También es posible descargar el código fuente desde el repositorio autorizado. Abrir la terminal en la raíz del proyecto. En Windows PowerShell, si la política de ejecución impide usar npm, utilizar npm.cmd en su lugar (por ejemplo, npm.cmd ci).
2. Crear e inicializar la base de datos
En PostgreSQL, crear una base de datos nueva denominada miniblog.

Con pgAdmin 4:
1. Conectarse al servidor PostgreSQL local.
2. Crear miniblog desde Databases > Create > Database.
3. Abrir Query Tool conectado específicamente a miniblog y ejecutar el contenido de db/setup.sql.
4. En la misma base de datos, ejecutar el contenido de db/seed.sql para insertar los datos iniciales.
5. Comprobar que existen tres autores y tres publicaciones.
Alternativamente, con psql disponible en el PATH y un usuario con permisos suficientes:
psql -h localhost -U postgres -d postgres -c "CREATE DATABASE miniblog;"
psql -h localhost -U postgres -d miniblog -v ON_ERROR_STOP=1 -f db/setup.sql
psql -h localhost -U postgres -d miniblog -v ON_ERROR_STOP=1 -f db/seed.sql
Consulta de verificación:
SELECT current_database() AS base_de_datos,
       (SELECT COUNT(*) FROM authors) AS autores,
       (SELECT COUNT(*) FROM posts) AS publicaciones;
Los scripts de inicialización se ejecutan una vez sobre una base nueva. No repetir el setup sobre tablas existentes ni el seed sobre datos ya insertados. El usuario configurado debe disponer de permisos suficientes para operar sobre las tablas.
3. Configurar las variables de entorno
Crear un archivo local .env a partir de .env.example. En PowerShell, si .env todavía no existe:
Copy-Item .env.example .env
Ejemplo de configuración local (sustituir el marcador por la contraseña propia):
PORT=3000
PGHOST=localhost
PGPORT=5432
PGDATABASE=miniblog
PGUSER=postgres
PGPASSWORD=TU_CONTRASENA_LOCAL
DATABASE_URL=
DATABASE_URL, cuando está definida con un valor no vacío, permite configurar la conexión mediante una cadena de conexión. Para la configuración local mostrada, dejarla vacía. Verificar que no existan variables de entorno heredadas en la terminal que anulen la configuración de los archivos .env o .env.test.

La contraseña debe corresponder al usuario PostgreSQL configurado, no a la contraseña maestra de pgAdmin. No subir .env, .env.test, contraseñas ni cadenas de conexión privadas al repositorio.
4. Iniciar la aplicación
npm run dev
El comando dev carga .env mediante la opción nativa --env-file de Node.js. El comando npm start inicia server.js y requiere que las variables necesarias estén disponibles en el entorno del proceso (por ejemplo, en Railway).
- API local: http://localhost:3000/authors
- Publicaciones: http://localhost:3000/posts
- Swagger UI: http://localhost:3000/api-docs/
- Especificación JSON: http://localhost:3000/openapi.json
Si se cambia PORT, ajustar el puerto en estas URLs. La API no tiene una ruta raíz de bienvenida; / puede devolver 404.
Endpoints REST
Método	Ruta	Descripción	Éxito
GET	/authors	Listar autores	200
GET	/authors/{id}	Consultar autor	200
POST	/authors	Crear autor	201
PUT	/authors/{id}	Actualizar autor	200
DELETE	/authors/{id}	Eliminar autor sin publicaciones	204
GET	/posts	Listar todas las publicaciones, incluidas las no publicadas	200
GET	/posts/{id}	Consultar publicación	200
GET	/posts/author/{authorId}	Listar publicaciones con detalle del autor	200
POST	/posts	Crear publicación	201
PUT	/posts/{id}	Actualizar publicación	200
DELETE	/posts/{id}	Eliminar publicación	204


Las listas se ordenan por id. Las eliminaciones exitosas responden sin cuerpo. Los IDs de ruta deben ser enteros positivos representados por dígitos decimales (máximo 2147483647).
Ejemplos de uso
Consultar autores y publicaciones por autor (solo lectura):
curl http://localhost:3000/authors
curl http://localhost:3000/posts/author/1
En Windows PowerShell puede utilizarse curl.exe en lugar de curl, o Invoke-RestMethod.

Crear un autor temporal desde Swagger UI (POST /authors, cuerpo JSON):
{
  "name": "Autor de ejemplo",
  "email": "autor.ejemplo@example.com",
  "bio": "Datos de demostración"
}
La respuesta es HTTP 201 e incluye los campos id, name, email, bio y created_at. El identificador y la fecha los genera PostgreSQL. Utilizar un correo único en cada prueba.

Crear una publicación (POST /posts, cuerpo JSON ilustrativo):
{
  "author_id": 1,
  "title": "Ejemplo de publicación",
  "content": "Contenido de demostración",
  "published": false
}
La respuesta HTTP 201 contiene id, author_id, title, content, published y created_at. El valor 1 es ilustrativo: para una prueba de escritura controlada, reemplazarlo por el ID del autor temporal creado anteriormente. Después, eliminar primero la publicación temporal y luego el autor temporal usando los IDs devueltos por la API.

Ejemplo ilustrativo de respuesta HTTP 200 de GET /posts/author/1 (las fechas reales dependen de la base de datos):
[
  {
    "id": 1,
    "author_id": 1,
    "title": "Primeros pasos con Express",
    "content": "Creacion de una API REST utilizando Express.",
    "published": false,
    "created_at": "2026-12-01T05:40:38.977Z",
    "author": {
      "id": 1,
      "name": "Ana Torres",
      "email": "ana@example.com",
      "bio": "Desarrolladora y escritora de tecnologia.",
      "created_at": "2026-12-01T05:40:38.977Z"
    }
  }
]
El ejemplo muestra un elemento, no la lista completa del seed. Si el autor existe sin publicaciones, la respuesta es [] con HTTP 200. Si el autor no existe, responde HTTP 404.
Validaciones y errores
- Autores: name y email obligatorios; email con formato validado y único. bio es opcional, de tipo texto o null.
- Publicaciones: author_id entero positivo de un autor existente, title y content obligatorios; published booleano, con valor predeterminado false.
- Se rechazan textos obligatorios vacíos o compuestos únicamente por espacios y caracteres nulos en campos de texto. Se recortan espacios al inicio y al final de nombre, email, título y contenido.
- PUT exige los campos obligatorios completos: omitir bio lo establece en null; omitir published lo establece en false.
- Las consultas utilizan parámetros SQL ($1, $2, etc.). Los errores internos se devuelven con un mensaje genérico.
HTTP	Significado en la API
200	Consulta o actualización exitosa
201	Recurso creado
204	Recurso eliminado, sin cuerpo
400	Solicitud inválida, ID inválido, email duplicado o conflicto de integridad referencial
404	Recurso o ruta inexistente
413	Cuerpo de solicitud demasiado grande
415	Formato o codificación no soportados cuando el parser genera este error
500	Error interno del servidor


Ejemplo de error por correo duplicado (HTTP 400):
{"error":"El email ya existe"}
Ejemplo de error al eliminar un autor con publicaciones asociadas (HTTP 400):
{"error":"El autor tiene publicaciones asociadas"}
Compatibilidad PostgreSQL 17 y 18
La auditoría inicial en Railway detectó un HTTP 500 al intentar eliminar un autor con publicaciones asociadas. El servicio reconocía el código SQLSTATE 23503, utilizado en el entorno local PostgreSQL 17.12, pero no contemplaba 23001 (restrict_violation) para la restricción ON DELETE RESTRICT en PostgreSQL 18.7.

Se corrigió services/authorsService.js para manejar ambos códigos y devolver HTTP 400. Se añadieron dos pruebas unitarias de regresión que simulan dichos códigos. La corrección se publicó en el commit bfa7621 (fix: support PostgreSQL 18 restrict violation), se desplegó en Railway y se comprobó mediante una nueva auditoría pública satisfactoria. No fue necesario modificar el esquema relacional.
Documentación OpenAPI y Swagger UI
La especificación se encuentra en [openapi.json](documentacion/openapi.json), en formato JSON, OpenAPI 3.0.3. Incluye los once endpoints, parámetros, cuerpos de solicitud, respuestas y esquemas reutilizables.

Con el servidor activo, abrir Swagger UI local o Swagger UI en Railway y utilizar Try it out > Execute para realizar solicitudes reales. La especificación también se sirve en /openapi.json. Se utiliza una URL de servidor relativa para evitar fijar el host local en la documentación desplegada.

Validación formal de la especificación desde la raíz del proyecto:
npx --yes @redocly/cli@latest lint --extends minimal documentacion/openapi.json
La validación se ejecutó satisfactoriamente durante la Etapa 8. La versión de la CLI descargada mediante @latest puede variar con el tiempo.
Pruebas automatizadas
Preparar la base de pruebas
1. Crear una base PostgreSQL separada denominada miniblog_test (servidor local).
2. Ejecutar únicamente db/setup.sql en esa base. No ejecutar db/seed.sql allí.
3. Crear .env.test a partir de .env.example si aún no existe; en PowerShell: Copy-Item .env.example .env.test.
4. Configurar las credenciales locales, PGHOST=localhost, PGDATABASE=miniblog_test y DATABASE_URL= (vacía). Verificar también que las variables heredadas por la terminal no anulen esos valores.
El archivo de pruebas valida la configuración y el resultado de current_database() antes de realizar operaciones de escritura. Las pruebas utilizan registros temporales y eliminan sus publicaciones y autores al finalizar cada caso. No dependen de identificadores consecutivos ni del seed de la base principal. No ejecutar simultáneamente dos suites contra la misma base de pruebas.
Ejecutar las pruebas
npm run test:unit
npm run test:integration
npm test
Las pruebas unitarias simulan las consultas de base de datos. Las pruebas de integración utilizan Supertest y PostgreSQL real, con un caso de fallo interno simulado para verificar el HTTP 500. No es necesario iniciar el servidor local para ejecutar las pruebas.

Resultados verificados durante la Etapa 9, el 2 de diciembre de 2026:
Grupo	Proyecto original	Repositorio clonado
Unitarias	10/10	10/10
Integración	20/20	20/20
Total	30/30	30/30
Código de salida	0	0


Se verificaron las once operaciones REST, casos de error y reproducibilidad. Se comprobó la limpieza de la base de pruebas durante la auditoría de integridad previa a la última ejecución desde el clon. No se ha medido un porcentaje de cobertura del código. El 100 % de pruebas aprobadas no equivale al 100 % de cobertura.
Despliegue en Railway
Estado: desplegado y verificado el 2 de diciembre de 2026.

La arquitectura desplegada consta de dos servicios en un mismo proyecto de Railway: la aplicación Node.js, vinculada a la rama main de GitHub, y PostgreSQL 18.7 con almacenamiento persistente. La aplicación se conecta a la base mediante la red privada de Railway.
Configuración del despliegue
1. Autorizar Railway en GitHub y seleccionar el repositorio del proyecto.
2. Crear el servicio de aplicación desde la rama main y añadir un servicio PostgreSQL denominado Postgres.
3. Configurar DATABASE_URL en el servicio de aplicación mediante la referencia de Railway ${{Postgres.DATABASE_URL}}. No copiar ni publicar credenciales privadas.
4. Inicializar la base remota con db/setup.sql y, después, db/seed.sql, una sola vez sobre una base nueva y vacía. Durante el despliegue se ejecutaron estos scripts desde la consola del servicio con Node.js y el pool de pg, previa verificación de la base y el host privados. El entorno de consola utilizado requirió mise exec -- node.
5. El script de inicio de la aplicación es npm start. El servidor respeta la variable PORT proporcionada por el entorno. El dominio público generado en Railway quedó asociado al puerto 8080.
6. Verificar los servicios activos, las consultas HTTP y Swagger UI mediante el dominio público.
URLs verificadas
Recurso	URL
Base de la API	https://henry-pi2-miniblog-production.up.railway.app
Autores	https://henry-pi2-miniblog-production.up.railway.app/authors
Publicaciones	https://henry-pi2-miniblog-production.up.railway.app/posts
Swagger UI	https://henry-pi2-miniblog-production.up.railway.app/api-docs/
OpenAPI JSON	https://henry-pi2-miniblog-production.up.railway.app/openapi.json


La URL base se utiliza como prefijo de los endpoints; la ruta / puede devolver 404.
Auditoría del despliegue
- Verificación de la conexión privada, inicialización de ambas tablas y carga de tres autores y tres publicaciones.
- Comprobación de restricciones e índices del modelo relacional.
- Auditoría HTTP pública de las once operaciones REST con registros temporales, casos válidos y errores esperados.
- Corrección de la incompatibilidad de SQLSTATE detectada en PostgreSQL 18 y redeployment exitoso desde GitHub.
- Nueva auditoría pública aprobada: HTTP 400 al intentar eliminar un autor con publicaciones, eliminación controlada de los registros temporales y conservación de los tres autores y las tres publicaciones originales. Código de salida 0.
- Swagger UI público funcional, con una solicitud GET /authors ejecutada satisfactoriamente (HTTP 200).
El despliegue se realizó con el plan Trial de Railway. Su permanencia en línea está sujeta a los límites de crédito, duración y condiciones del plan vigente; no se garantiza disponibilidad indefinida.
Alcance de seguridad
La API es académica y no implementa autenticación ni autorización. No debe utilizarse con datos personales reales ni como un servicio de producción para información sensible. Swagger UI permite ejecutar operaciones de escritura sobre la base conectada; las pruebas manuales deben utilizar únicamente datos temporales y eliminar dichos registros al terminar. No se realizó una auditoría exhaustiva de seguridad ni pruebas de carga.
Reproducibilidad desde GitHub
El 2 de diciembre de 2026 se realizó una comprobación desde una carpeta independiente denominada HENRY-PI2-MiniBlog-verificacion, clonando el commit bfa7621 de la rama main:
Comprobación	Resultado observado
Clonación desde GitHub	Exitosa
Instalación mediante npm ci	138 paquetes instalados, 139 auditados; código de salida 0
Auditoría de dependencias de la instalación	0 vulnerabilidades reportadas en esa ejecución
Inicialización desde db/setup.sql y db/seed.sql del clon	3 autores y 3 publicaciones
Base de datos de la aplicación clonada	miniblog_verificacion
Arranque de la API clonada	Puerto 3001
Consultas /authors y /posts	3 registros en cada respuesta
Swagger UI del clon	11 operaciones REST visibles
Pruebas automatizadas desde el clon	10 unitarias y 20 de integración aprobadas; código de salida 0


Se emplearon archivos de entorno locales excluidos de Git y se reutilizó la base de testing independiente miniblog_test, sin ejecutar las pruebas simultáneamente desde ambos repositorios. No se requirió modificar el código de la copia para ejecutar la aplicación o la suite.

Durante npm ci se mostró una advertencia relacionada con el script de instalación de @scarf/scarf; la instalación concluyó correctamente sin autorizar manualmente dicho script. Los resultados de auditoría de dependencias son específicos de la fecha de ejecución y no constituyen una garantía permanente.

Para repetir esta comprobación sin interferir con una instalación existente, utilizar una nueva carpeta, una base nueva para la aplicación y un puerto disponible; ajustar PGDATABASE y PORT en el .env correspondiente. Mantener miniblog_test como base separada para las pruebas de integración, inicializada únicamente con db/setup.sql.
Registro del uso de IA
El proceso de planificación, implementación, pruebas, decisiones, correcciones, evidencias y commits se registra en [uso-ia.md](documentacion/uso-ia.md). El registro es independiente de este README y documenta la colaboración real durante el desarrollo.

Las [evidencias de la Etapa 9](documentacion/evidencias/etapa-09/) incluyen el despliegue, las incidencias detectadas, su corrección, la auditoría pública y la reproducibilidad desde GitHub.
Autoría
Proyecto académico desarrollado por Juan-Santi, estudiante del programa Full Stack de HENRY, como Proyecto Integrador del Módulo 2. La asistencia de IA utilizada durante el desarrollo se detalla en el registro correspondiente.