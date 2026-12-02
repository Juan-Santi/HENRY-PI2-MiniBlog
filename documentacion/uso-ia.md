# Registro de uso de Inteligencia Artificial

## Proyecto Integrador M2 — HENRY

- **Proyecto:** API MiniBlog.
- **Desarrollador:** Juan-Santi.
- **Escenario:** DevSpark.
- **Fecha de inicio:** 30 de noviembre de 2026.
- **Asistente de IA:** ChatGPT.
- **Tecnologías principales:** Node.js, Express y PostgreSQL.
- **Objetivo académico:** alcanzar el nivel EXCELENTE en las seis categorías de la rúbrica de HENRY.

---

## 1. Objetivo de la documentación

El presente documento tiene como finalidad registrar de manera cronológica, transparente y verificable el uso de inteligencia artificial durante el desarrollo del Proyecto Integrador M2 — API MiniBlog.

La inteligencia artificial será utilizada como herramienta de asistencia técnica, planificación, aprendizaje, revisión de código, identificación de riesgos, resolución de errores y diseño de pruebas.

El estudiante mantiene la responsabilidad sobre las decisiones técnicas, la implementación, la comprensión del código y la verificación de los resultados.

## 2. Metodología de colaboración

### Responsabilidades del estudiante

- Analizar los requisitos funcionales y la rúbrica de evaluación.
- Formular, revisar y enviar instrucciones a ChatGPT.
- Evaluar las recomendaciones técnicas recibidas.
- Escribir manualmente el código en Visual Studio Code.
- Comprender las funcionalidades implementadas.
- Ejecutar las pruebas y verificar sus resultados.
- Participar en la identificación y corrección de errores.
- Tomar las decisiones finales del proyecto.
- Mantener actualizado el repositorio Git.

### Responsabilidades de ChatGPT

- Asistir con criterio de desarrollador senior.
- Analizar requisitos y detectar inconsistencias.
- Proponer soluciones técnicamente justificadas.
- Orientar la organización y arquitectura del proyecto.
- Explicar el código y sus componentes.
- Identificar riesgos de seguridad e integridad de datos.
- Proponer pruebas y criterios de aceptación.
- Asistir durante la depuración.
- Diferenciar las recomendaciones de los resultados comprobados.

### Circuito de desarrollo

Analizar → Planificar → Implementar → Ejecutar → Probar → Corregir → Documentar → Commit.

No se registrarán como exitosas pruebas que no hayan sido ejecutadas ni se presentarán implementaciones propuestas como funcionalidades verificadas.

---

## 3. Actividades preparatorias anteriores

Los siguientes registros corresponden a resúmenes retrospectivos de las actividades preparatorias realizadas antes del inicio del registro formal de interacciones.

No constituyen transcripciones literales de prompts ni respuestas anteriores.

### 3.1. Revisión de los requisitos

Se revisaron los requisitos funcionales, el entregable final, la secuencia de desarrollo recomendada y las seis categorías de evaluación de HENRY.

Se identificó como alcance principal:

- Dos entidades relacionadas: authors y posts.
- Once endpoints REST obligatorios.
- Persistencia mediante PostgreSQL.
- Integración con Express y pg.
- Consultas SQL parametrizadas.
- Validaciones y manejo de errores.
- Un mínimo de seis pruebas automatizadas.
- Documentación OpenAPI.
- README y configuración del entorno.
- Despliegue en Railway.

Se estableció como objetivo alcanzar el nivel EXCELENTE en las seis categorías de evaluación.

### 3.2. Preparación del entorno de desarrollo

Según las verificaciones realizadas previamente por el estudiante, se dispone de las siguientes herramientas:

| Herramienta | Estado reportado |
|---|---|
| Visual Studio Code | Instalado y operativo |
| Node.js v26.13.1 | Instalado |
| npm 11.20.0 | Instalado |
| Git 2.56.0 | Instalado |
| PostgreSQL 17 | Servicio activo |
| pgAdmin 4 | Conexión comprobada |
| GitHub | Acceso confirmado |
| Railway | Cuenta disponible |

Se ejecutó previamente una consulta SQL satisfactoria para comprobar el funcionamiento de PostgreSQL.

Las versiones indicadas corresponden a los resultados reportados por el estudiante y quedan sujetas a nuevas comprobaciones cuando sean necesarias.

### 3.3. Configuración de Git y GitHub

Se configuró y verificó la identidad global de Git utilizando:

- Nombre: Juan-Santi.
- Correo: dirección privada noreply proporcionada por GitHub.

### 3.4. Creación del repositorio local

Se estableció la siguiente ubicación para el proyecto:

`C:\Users\vrjsa\Proyectos\HENRY-PI2-MiniBlog`

Se seleccionó una ubicación fuera de OneDrive.

El repositorio local fue inicializado mediante:

`git init -b main`

### 3.5. Creación del archivo .gitignore

Se creó y revisó el archivo .gitignore para excluir dependencias, variables de entorno confidenciales, archivos de cobertura, registros y archivos temporales.

### 3.6. Creación del registro de uso de IA

Se creó el archivo:

`documentacion/uso-ia.md`

Al inicio de la Etapa 0, el archivo se encontraba vacío y todavía no se había realizado ningún commit.

---

## 4. Registro cronológico de interacciones

# ETAPA 0 — Planificación y documentación inicial

## Interacción 01 — Planificación técnica del proyecto

**Fecha:** 30 de noviembre de 2026.

**Herramienta de IA:** ChatGPT.

**Objetivo:** establecer la planificación técnica, analizar los requisitos, identificar riesgos y definir una metodología de desarrollo orientada al nivel EXCELENTE de la rúbrica.

### 4.1. Prompt real enviado a ChatGPT

A continuación, se registra la instrucción enviada a ChatGPT para orientar la planificación técnica del proyecto.

> Antes de iniciar la programación de mi Proyecto Integrador M2 — API MiniBlog de HENRY, quiero establecer una planificación técnica que nos permita alcanzar el nivel EXCELENTE en las seis categorías de la rúbrica.
>
> Mi propuesta inicial consiste en organizar el desarrollo por etapas, respetando la secuencia recomendada por HENRY, priorizando los requisitos obligatorios y dejando las funcionalidades opcionales para después de completar el alcance principal.
>
> Necesito que actúes como desarrollador senior y realices las siguientes actividades:
>
> 1. Analiza los requisitos funcionales, el entregable final y las seis categorías de la rúbrica que te he proporcionado.
> 2. Evalúa mi propuesta de desarrollo e identifica posibles riesgos, inconsistencias y omisiones.
> 3. Propón una arquitectura sencilla, segura y mantenible, adecuada al alcance del proyecto.
> 4. Establece las etapas de desarrollo, sus objetivos y criterios de aceptación.
> 5. Define cómo verificaremos cada implementación antes de realizar su correspondiente commit.
> 6. Considera el plazo de entrega del 1–2 de diciembre de 2026, evitando complejidades innecesarias.
> 7. Establece la estructura inicial del registro de uso de IA en `documentacion/uso-ia.md`, diferenciando las actividades preparatorias anteriores de las interacciones reales que comenzaremos a registrar desde ahora.
>
> Justifica las recomendaciones técnicas y diferencia claramente los requisitos obligatorios de las mejoras propuestas.
>
> No generes todavía código de implementación. Primero debemos analizar, acordar y documentar nuestra planificación antes de avanzar a la creación de los scripts SQL.
>
> Recuerda que escribiré manualmente el código en Visual Studio Code, analizaré las recomendaciones y ejecutaré personalmente las pruebas correspondientes.

### 4.2. Respuesta de ChatGPT

A continuación, se presenta una síntesis documentada de la respuesta real recibida, organizada por componentes técnicos. No constituye una transcripción literal íntegra.

#### Evaluación de la propuesta

ChatGPT consideró técnicamente adecuada la metodología de desarrollo por etapas y recomendó mantener la secuencia indicada por HENRY, incluyendo el uso temporal de arrays antes de integrar PostgreSQL.

Se establecieron cuatro principios fundamentales:

- Correctitud.
- Integridad.
- Mantenibilidad.
- Verificabilidad.

Se recomendó evitar funcionalidades y herramientas innecesarias, como frontend, autenticación, ORM o Docker, debido a que no forman parte del alcance obligatorio.

#### Cobertura de la rúbrica

| Categoría | Estrategia técnica |
|---|---|
| API REST | Implementar y verificar los once endpoints obligatorios. |
| Modelado y persistencia | Implementar PK, FK, restricciones y scripts SQL. |
| Integración Express y PostgreSQL | Utilizar Pool, consultas parametrizadas, servicios y async/await. |
| Validaciones y errores | Validar entradas, relaciones y recursos inexistentes mediante manejo consistente de errores. |
| Testing automatizado | Implementar como mínimo seis pruebas y ampliar la cobertura según las necesidades. |
| Documentación y Deployment | Completar OpenAPI, README, configuración y despliegue en Railway. |

#### Arquitectura propuesta

Se recomendó una arquitectura modular con separación de responsabilidades:

- Configuración de base de datos.
- Rutas.
- Controladores.
- Servicios.
- Middleware de errores.
- Aplicación Express.
- Servidor HTTP.
- Pruebas automatizadas.
- Scripts SQL.
- Documentación técnica.

También se propuso separar app.js de server.js para facilitar las pruebas automatizadas.

#### Modelo de datos

Se mantendrán las dos entidades definidas en la consigna:

**authors**

- id
- name
- email
- bio
- created_at

**posts**

- id
- author_id
- title
- content
- published
- created_at

La relación será de uno a muchos mediante la clave foránea posts.author_id, referenciada a authors.id.

#### Riesgos técnicos identificados

- Inyección SQL.
- Duplicidad de correos electrónicos.
- Identificadores inválidos.
- Relaciones con autores inexistentes.
- Eliminación de autores con publicaciones asociadas.
- Exposición de credenciales.
- Alteración de datos durante las pruebas.
- Incompatibilidad de dependencias.
- Diferencias entre la documentación OpenAPI y la API implementada.
- Incorporación de funcionalidades innecesarias.

#### Recomendaciones técnicas pendientes de confirmación

- Email obligatorio, válido y único.
- Bio opcional.
- Published de tipo booleano y con valor inicial false.
- Generación automática de created_at.
- Protección frente a la eliminación de autores con publicaciones asociadas.
- Validación de identificadores enteros positivos.
- Consultas SQL parametrizadas.
- Base de datos independiente para pruebas.
- Utilización de Vitest y Supertest, previa verificación de compatibilidad.
- Manejo centralizado de errores.

Estas recomendaciones serán contrastadas con los requisitos originales antes de su implementación.

#### Etapas de desarrollo

| Etapa | Actividad |
|---|---|
| 0 | Planificación y documentación inicial. |
| 1 | Creación de scripts SQL de setup y seed. |
| 2 | Verificación de PostgreSQL. |
| 3 | Implementación de endpoints mediante arrays en memoria. |
| 4 | Conexión de Express con PostgreSQL. |
| 5 | Sustitución de arrays por consultas SQL reales. |
| 6 | Validaciones y middleware de errores. |
| 7 | Testing automatizado. |
| 8 | Documentación OpenAPI y README. |
| 9 | Deployment en Railway y verificación final. |

#### Estrategia de pruebas

ChatGPT propuso inicialmente 19 casos de prueba para cubrir operaciones CRUD, recursos inexistentes, identificadores inválidos, campos obligatorios, emails duplicados e integridad referencial.

La cantidad mínima obligatoria se mantiene en seis pruebas automatizadas.

La cobertura definitiva se determinará durante la implementación y validación.

#### Control de versiones

Se recomendó realizar commits pequeños y descriptivos después de revisar los cambios, ejecutar las verificaciones correspondientes y actualizar la documentación del uso de IA.

### 4.3. Revisión crítica del estudiante

El estudiante revisó la propuesta e identificó una modificación necesaria en la planificación temporal.

**Instrucción real del estudiante:**

> El tema de las fechas de entregas deberian ser modificadas. Avanzaremos lo mejor y mas que se pueda sin distinguir los dias, la idea es tenerlo listo lo antes posible.

### 4.4. Corrección de la planificación

Como resultado de la revisión del estudiante, ChatGPT modificó la estrategia de ejecución, eliminando la distribución de etapas por días.

**Extracto literal de la respuesta corregida:**

> El desarrollo del proyecto se realizará de manera continua, sin asignar fechas específicas a cada etapa.
>
> El objetivo es completar, verificar y desplegar API MiniBlog en el menor tiempo posible, manteniendo los estándares técnicos y académicos establecidos para alcanzar el nivel EXCELENTE en las seis categorías de evaluación de HENRY.

Se establecieron los siguientes criterios de ejecución:

- Avance continuo.
- Aprovechamiento eficiente del tiempo disponible.
- Respeto de la secuencia de desarrollo.
- Validación antes de avanzar.
- Priorización de los requisitos obligatorios.
- Documentación continua del uso de IA.
- Finalización y despliegue con la mayor anticipación posible.

El periodo oficial de entrega inicia el 2 de diciembre y finaliza el 3 de diciembre de 2026. Se mantiene como referencia límite, pendiente de confirmar la hora exacta de cierre.

### 4.5. Decisiones adoptadas

- Desarrollar el proyecto por etapas.
- Priorizar los requisitos obligatorios.
- Mantener un registro cronológico del uso de IA.
- Escribir manualmente el código.
- Ejecutar verificaciones antes de cada commit.
- Avanzar continuamente, sin asignar etapas a días específicos.
- Evitar complejidades innecesarias.
- Utilizar el nivel EXCELENTE como objetivo de aceptación.

Las decisiones específicas sobre el modelo de datos, arquitectura y comportamiento de los endpoints serán revisadas antes de su implementación.

### 4.6. Implementación realizada

Durante esta interacción no se generó código de implementación de la API.

Se estableció la planificación técnica y se preparó el contenido inicial del registro de uso de inteligencia artificial.

### 4.7. Pruebas y resultados

No se ejecutaron pruebas de software debido a que esta etapa corresponde a la planificación.

Se verificó el estado del repositorio mediante Git.

- Rama activa: main.
- Archivos incorporados: 2.
- Líneas incorporadas: 384.
- Primer commit ejecutado satisfactoriamente.
- Estado posterior al commit: working tree clean.

### 4.8. Correcciones aplicadas

Se sustituyó el cronograma distribuido por días por una estrategia de desarrollo continuo orientada a finalizar el proyecto lo antes posible.

### 4.9. Commit asociado

**Mensaje:**

`docs:initialize project planning and AI usage log`

**Identificador:** df57991.

**Fecha:** 30 de noviembre de 2026.

**Estado:** ejecutado y verificado correctamente.

### 4.10. Estado de la etapa

ETAPA 0 COMPLETADA.

Planificación técnica establecida, documentación inicial
preparada y primer commit verificado satisfactoriamente.


---


# ETAPA 1 — Diseño e implementación del modelo de datos

## Interacción 02 — Creación de los scripts SQL

**Fecha:** 30 de noviembre de 2026.

**Herramienta de IA:** ChatGPT.

**Objetivo:** diseñar e implementar el modelo relacional
y los scripts SQL de setup y seed para PostgreSQL 17.

### 1. Prompt real enviado a ChatGPT

Ahora seguimos la etapa1

Habiendo completado la Etapa 0 de planificación y documentación inicial de mi Proyecto Integrador M2 — API MiniBlog de HENRY, quiero iniciar la Etapa 1, correspondiente al diseño e implementación de los scripts SQL de setup y seed.

Necesito que actúes como desarrollador senior especializado en PostgreSQL y realices las siguientes actividades:

1. Analiza los requisitos del modelo relacional de las entidades authors y posts.
2. Define los tipos de datos adecuados para cada campo, justificando su elección.
3. Establece las claves primarias, la clave foránea, las restricciones NOT NULL, UNIQUE y los valores predeterminados necesarios.
4. Analiza la política de eliminación de autores con publicaciones asociadas, garantizando la integridad referencial.
5. Revisa las recomendaciones técnicas de la Etapa 0 antes de adoptarlas.
6. Propón el contenido de los archivos db/setup.sql y db/seed.sql, respetando exclusivamente los campos solicitados por HENRY.
7. Define datos iniciales que posteriormente permitan comprobar las operaciones CRUD, las relaciones entre entidades y las validaciones.
8. Identifica posibles riesgos relacionados con la ejecución repetida de los scripts, la pérdida accidental de datos y las inconsistencias en PostgreSQL.
9. Establece los criterios de aceptación que utilizaremos para verificar esta implementación antes del siguiente commit.

Diferencia claramente los requisitos obligatorios de las decisiones técnicas propuestas.

Trabajaremos con PostgreSQL 17. Evita complejidades innecesarias, funcionalidades fuera del alcance y operaciones destructivas injustificadas.

Explícame el código y sus componentes para que pueda comprenderlo y escribirlo manualmente en Visual Studio Code.

No avances todavía a Express ni a la implementación de los endpoints. Primero debemos completar los scripts SQL y posteriormente verificar su funcionamiento real en PostgreSQL.

Recuerda que debemos documentar esta interacción, las decisiones adoptadas, la implementación efectiva, las pruebas reales y el commit correspondiente en documentacion/uso-ia.md.

### 2. Respuesta de ChatGPT

El siguiente contenido constituye una síntesis
documentada de la respuesta real recibida.

ChatGPT propuso diseñar dos tablas relacionadas:
authors y posts, respetando exclusivamente los campos
establecidos en los requisitos del proyecto.

#### 2.1. Modelo de datos propuesto

Tabla authors:

| Campo | Tipo | Restricciones |
|---|---|---|
| id | INTEGER | PRIMARY KEY, IDENTITY |
| name | TEXT | NOT NULL, CHECK |
| email | TEXT | NOT NULL, UNIQUE, CHECK |
| bio | TEXT | Opcional |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() |

Tabla posts:

| Campo | Tipo | Restricciones |
|---|---|---|
| id | INTEGER | PRIMARY KEY, IDENTITY |
| author_id | INTEGER | FOREIGN KEY, NOT NULL |
| title | TEXT | NOT NULL, CHECK |
| content | TEXT | NOT NULL, CHECK |
| published | BOOLEAN | NOT NULL, DEFAULT FALSE |
| created_at | TIMESTAMPTZ | NOT NULL, DEFAULT NOW() |

#### 2.2. Recomendaciones técnicas

- INTEGER para los identificadores.
- GENERATED ALWAYS AS IDENTITY para generar IDs.
- TEXT para almacenar cadenas de texto.
- BOOLEAN para representar el estado de publicación.
- TIMESTAMPTZ para las fechas de creación.
- PRIMARY KEY para ambas tablas.
- FOREIGN KEY para relacionar posts con authors.
- NOT NULL para los campos obligatorios.
- UNIQUE para el email de los autores.
- CHECK para impedir cadenas vacías o compuestas
  exclusivamente por espacios en blanco.
- DEFAULT FALSE para published.
- DEFAULT NOW() para created_at.
- ON DELETE RESTRICT para proteger las publicaciones
  frente a eliminaciones accidentales de autores.
- Índice sobre posts.author_id.
- Transacciones mediante BEGIN y COMMIT.

#### 2.3. Integridad referencial

ChatGPT analizó las políticas de eliminación
ON DELETE CASCADE, SET NULL y RESTRICT.

Se recomendó ON DELETE RESTRICT para impedir que
un autor con publicaciones asociadas pueda ser
eliminado accidentalmente.

#### 2.4. Scripts propuestos

- db/setup.sql: creación de tablas, restricciones
  e índice.
- db/seed.sql: inserción de tres autores ficticios
  y tres publicaciones relacionadas.

Se propuso utilizar INNER JOIN para obtener los
identificadores de los autores mediante sus emails,
evitando depender de identificadores fijos.

#### 2.5. Datos iniciales

| Autor | Publicaciones |
|---|---|
| Ana Torres | 2 |
| Carlos Mendoza | 1 |
| Laura Ruiz | 0 |

Se establecieron dos publicaciones con estado TRUE
y una publicación con estado FALSE.

Laura Ruiz tiene una biografía con valor NULL.

Estos datos permitirán comprobar posteriormente
operaciones CRUD, relaciones, campos opcionales
y estados de publicación.

#### 2.6. Riesgos identificados

- Pérdida accidental de datos.
- Duplicidad de emails.
- Publicaciones asociadas a autores inexistentes.
- Eliminación de autores con publicaciones.
- Dependencia de identificadores fijos.
- Ejecución repetida de los scripts.

Se recomendó evitar instrucciones destructivas
como DROP TABLE y TRUNCATE TABLE.

Los scripts están destinados a inicializar una
base de datos nueva. No están diseñados como
migraciones ni como scripts idempotentes.

#### 2.7. Referencias técnicas

Documentación oficial de PostgreSQL 17:

- https://www.postgresql.org/docs/17/ddl-identity-columns.html
- https://www.postgresql.org/docs/17/ddl-constraints.html
- https://www.postgresql.org/docs/17/sql-createtable.html

#### 2.8. Criterios de aceptación

- Creación correcta de ambas tablas.
- Generación automática de identificadores.
- Funcionamiento de claves primarias y foránea.
- Validación de restricciones.
- Funcionamiento de valores predeterminados.
- Inserción de los datos iniciales.
- Verificación de la relación mediante JOIN.
- Comprobación de la persistencia.
- Protección de la integridad referencial.
- Comprobación del comportamiento ante ejecuciones
  repetidas de los scripts.

### 3. Análisis y decisiones del estudiante

Se revisaron las recomendaciones técnicas de ChatGPT
y se incorporaron al diseño del modelo relacional.

Se adoptaron las restricciones de integridad,
la generación automática de identificadores,
el uso de transacciones y la política ON DELETE RESTRICT.

Durante la implementación se solicitaron explicaciones
sobre instrucciones SQL que todavía no eran familiares.

### 4. Implementación realizada

Se crearon los siguientes archivos:

- db/setup.sql
- db/seed.sql

La implementación combinó escritura manual
e incorporación de fragmentos de código sugeridos
por ChatGPT.

Los archivos contienen el modelo relacional y los
datos iniciales definidos durante esta interacción.

### 5. Pruebas y resultados

Se verificó la estructura de carpetas del proyecto
mediante el comando tree /F.

Se realizó una revisión visual de ambos scripts
mediante capturas de Visual Studio Code, comprobando
las instrucciones, restricciones, paréntesis,
comas y relaciones entre entidades.

No se identificaron errores en el código visible.

La ejecución y validación funcional en PostgreSQL 17
permanece pendiente y corresponde a la Etapa 2.

### 6. Correcciones aplicadas

Se detectó que la carpeta db había sido creada
inicialmente dentro de documentacion.

Se corrigió su ubicación mediante el comando:

Move-Item -Path .\documentacion\db -Destination .\

Posteriormente, se verificó la estructura del
proyecto mediante el comando tree /F.

También se comprobó la presencia de las comas
en las líneas 11 y 21 de setup.sql y en la línea 50
de seed.sql.

No fue necesario corregir estas instrucciones SQL.

### 7. Commit asociado

**Mensaje propuesto:**

feat: add PostgreSQL setup and seed scripts

**Identificador:** pendiente.

**Estado:** no ejecutado.

El commit se realizará después de comprobar
el funcionamiento de ambos scripts en PostgreSQL.

### 8. Estado de la etapa

Implementación de los scripts SQL completada.

Revisión visual realizada satisfactoriamente.

Validación funcional y commit pendientes.

---


ETAPA 2 — Verificación funcional de PostgreSQL
Interacción 03 — Validación del modelo relacional
Fecha: 30 de noviembre al 1 de diciembre de 2026 (hora local).

Herramienta de IA: ChatGPT.

Objetivo: verificar la ejecución de los scripts SQL, la estructura, los datos iniciales, las relaciones y el comportamiento de las restricciones de integridad en PostgreSQL 17, conservando evidencias reales del proceso.
1. Prompt real enviado a ChatGPT
Vamos a iniciar la etapa2

Habiendo completado la escritura y revisión visual de los archivos db/setup.sql y db/seed.sql de mi Proyecto Integrador M2 — API MiniBlog de HENRY, quiero iniciar la Etapa 2, correspondiente a la verificación funcional del modelo relacional en PostgreSQL 17.

Necesito que actúes como desarrollador senior especializado en PostgreSQL y realices las siguientes actividades:
1. Oriéntame en la creación de una base de datos independiente denominada miniblog mediante pgAdmin 4.
2. Indícame cómo ejecutar correctamente los archivos setup.sql y seed.sql, verificando los resultados de cada ejecución.
3. Establece consultas SQL para comprobar la estructura de las tablas, sus tipos de datos, claves primarias, clave foránea, restricciones e índice.
4. Verifica la inserción de los tres autores y las tres publicaciones iniciales.
5. Propón consultas JOIN para comprobar la relación de uno a muchos entre autores y publicaciones.
6. Diseña pruebas positivas y negativas que permitan comprobar las restricciones NOT NULL, UNIQUE, CHECK, FOREIGN KEY y ON DELETE RESTRICT.
7. Comprueba el funcionamiento de los identificadores automáticos y los valores predeterminados de published y created_at.
8. Evalúa el comportamiento de los scripts ante ejecuciones repetidas, evitando la pérdida accidental de información.
9. Utiliza transacciones y ROLLBACK cuando corresponda para evitar que las pruebas alteren permanentemente los datos iniciales.
10. Establece los criterios de aceptación necesarios para comprobar la persistencia, consistencia e integridad de los datos.
11. Oriéntame en la documentación de los resultados reales y la preparación del segundo commit.
12. Establece una estructura organizada para almacenar las evidencias visuales de cada etapa del proyecto.
13. Indícame durante cada actividad cuándo debo realizar una captura de pantalla, cómo nombrarla, dónde guardarla y cómo incorporarla al registro de uso de IA.
14. Revisemos las capturas reales disponibles de las etapas 0 y 1 para incorporarlas a la documentación sin fabricar evidencias ni repetir innecesariamente actividades ya realizadas.
Trabajaremos paso a paso. Proporciona únicamente las instrucciones correspondientes a cada paso y revisa mis resultados antes de continuar con el siguiente.

Explica las instrucciones SQL que utilicemos para que pueda comprender su funcionamiento y finalidad.

No consideres ninguna prueba exitosa hasta que haya sido ejecutada y verificada.

Desde el inicio, debemos registrar esta interacción como Interacción 03 en documentacion/uso-ia.md.

La documentación deberá incluir:
- Prompts reales enviados a ChatGPT.
- Respuestas reales o síntesis expresamente identificadas.
- Análisis y decisiones del estudiante.
- Implementaciones realizadas.
- Capturas de pantalla reales del proceso.
- Comandos ejecutados.
- Pruebas y resultados obtenidos.
- Errores identificados.
- Correcciones aplicadas.
- Commits realizados y verificados.
Las evidencias visuales deberán organizarse por etapas dentro de documentacion/evidencias/ y vincularse mediante rutas relativas desde uso-ia.md.

No debemos fabricar evidencias, exponer credenciales ni registrar resultados que no hayan sido comprobados.

Recuerda que nuestro objetivo es alcanzar el nivel EXCELENTE en las seis categorías de la rúbrica de HENRY, especialmente en esta etapa la categoría de Modelado y Persistencia en PostgreSQL.

Debemos avanzar con eficiencia, evitando tareas redundantes y complejidades innecesarias.

No avances todavía a Express ni a la implementación de los endpoints. Primero debemos verificar completamente el funcionamiento de nuestra base de datos.
2. Respuesta de ChatGPT
Síntesis retrospectiva de las respuestas reales de esta interacción; no es una transcripción literal íntegra.

ChatGPT orientó la verificación paso a paso mediante pgAdmin 4 y PostgreSQL 17. Propuso organizar las capturas por etapa, crear una base de datos independiente, verificar la conexión antes de ejecutar los scripts y comprobar los resultados mediante consultas de lectura.

Se recomendó ejecutar primero setup.sql y después seed.sql, sin repetirlos innecesariamente. Para verificar los datos se utilizaron COUNT(*) y LEFT JOIN. Para inspeccionar la estructura se utilizaron information_schema.columns, pg_constraint y pg_indexes.

Se explicó que TRUE indica una publicación marcada como publicada, FALSE una publicación existente no publicada y NULL en el resultado del LEFT JOIN la ausencia de una publicación asociada. Se aclaró que la publicación no publicada sí está almacenada. También se explicó la diferencia entre ejecutar repetidamente consultas de lectura y operaciones de escritura.

Para comprobar el comportamiento de las restricciones, ChatGPT propuso un bloque PL/pgSQL con una transacción, captura de errores esperados y ROLLBACK. Se aclaró que la reversión no necesariamente restaura los valores consumidos de las secuencias de identidad.

Se distinguió entre estas comprobaciones de PostgreSQL y las pruebas automatizadas de la API que se implementarán en una etapa posterior. La verificación de catálogos internos y de índices fue una recomendación técnica adicional, no un requisito individual de la rúbrica confirmado independientemente.
3. Análisis y decisiones del estudiante
El estudiante ejecutó las instrucciones en su entorno local, remitió capturas para comprobar los resultados y solicitó explicaciones sobre las consultas y su finalidad.

Se acordó avanzar por pasos, conservar aproximadamente cuatro o cinco capturas representativas por etapa, sin establecer un límite rígido, y registrar las demás comprobaciones mediante texto. Se conservó excepcionalmente una sexta captura en la Etapa 2 por su valor como evidencia del funcionamiento de las restricciones.

Extractos literales de consultas y decisiones del estudiante:
Sera que muchas evidencias, podria ser 4 o 5 por etapa?

Pero como existe de ANA Primeros pasos y no esta registrada o grabada o incluida?

Que pasa si varias veces ejecuto f5 o el tringulito

Toda esta info pruebas lo solicita en el entregabe o cual es el objeto de eso

A partir de estas consultas se aclararon los conceptos de publicación, persistencia, ejecución SQL y alcance de las verificaciones, y se agruparon las pruebas de integridad en un solo bloque para reducir tareas redundantes.
4. Implementación realizada y comandos utilizados
- Se incorporaron las capturas reales de las etapas 0 y 1 al repositorio.
- Se creó la base de datos miniblog mediante pgAdmin 4.
- Se abrió Query Tool conectado a miniblog con el usuario postgres.
- Se ejecutaron los archivos db/setup.sql y db/seed.sql previamente implementados.
- Se realizaron las consultas y pruebas de integridad descritas a continuación.
- No se desarrollaron endpoints ni se incorporó Express durante esta etapa.
Las siguientes consultas reproducen las instrucciones utilizadas, con formato normalizado para su lectura.
4.1. Comprobación de conexión
SELECT current_database() AS base_de_datos,
       current_user AS usuario;
4.2. Conteo de registros inicial y final
SELECT
    (SELECT COUNT(*) FROM authors) AS total_autores,
    (SELECT COUNT(*) FROM posts) AS total_publicaciones;
4.3. Relación entre autores y publicaciones
SELECT
    a.id,
    a.name,
    p.title,
    p.published
FROM authors AS a
LEFT JOIN posts AS p
    ON a.id = p.author_id
ORDER BY a.id, p.id;
4.4. Estructura de las tablas
SELECT
    table_name,
    column_name,
    data_type,
    is_nullable,
    column_default,
    is_identity
FROM information_schema.columns
WHERE table_schema = 'public'
    AND table_name IN ('authors', 'posts')
ORDER BY table_name, ordinal_position;
4.5. Restricciones de integridad
SELECT
    conrelid::regclass AS tabla,
    conname AS restriccion,
    pg_get_constraintdef(oid) AS definicion
FROM pg_constraint
WHERE conrelid IN (
    'public.authors'::regclass,
    'public.posts'::regclass
)
ORDER BY tabla, restriccion;
4.6. Índices
SELECT
    tablename,
    indexname,
    indexdef
FROM pg_indexes
WHERE schemaname = 'public'
    AND tablename IN ('authors', 'posts')
ORDER BY tablename, indexname;
4.7. Bloque de pruebas de integridad
Código propuesto por ChatGPT y ejecutado por el estudiante en pgAdmin, con resultados comprobados mediante los seis mensajes OK y ROLLBACK de la captura correspondiente:
BEGIN;

DO $$
DECLARE
    autor_prueba authors%ROWTYPE;
    post_prueba posts%ROWTYPE;
BEGIN
    -- Prueba 1: datos validos y valores automaticos
    INSERT INTO authors (name, email)
    VALUES ('Autor de prueba', 'prueba@example.com')
    RETURNING * INTO autor_prueba;

    INSERT INTO posts (author_id, title, content)
    VALUES (autor_prueba.id, 'Titulo de prueba', 'Contenido de prueba')
    RETURNING * INTO post_prueba;

    IF autor_prueba.id IS NULL
        OR post_prueba.id IS NULL
        OR autor_prueba.created_at IS NULL
        OR post_prueba.created_at IS NULL
        OR post_prueba.published IS DISTINCT FROM FALSE
    THEN
        RAISE EXCEPTION 'FALLO: valores automaticos';
    END IF;

    RAISE NOTICE 'OK 1: datos validos y valores automaticos';

    -- Prueba 2: nombre nulo
    BEGIN
        INSERT INTO authors (name, email)
        VALUES (NULL, 'nulo@example.com');
        RAISE EXCEPTION 'FALLO: nombre nulo aceptado';
    EXCEPTION
        WHEN not_null_violation THEN
            RAISE NOTICE 'OK 2: nombre nulo rechazado';
    END;

    -- Prueba 3: nombre vacio
    BEGIN
        INSERT INTO authors (name, email)
        VALUES ('   ', 'vacio@example.com');
        RAISE EXCEPTION 'FALLO: nombre vacio aceptado';
    EXCEPTION
        WHEN check_violation THEN
            RAISE NOTICE 'OK 3: nombre vacio rechazado';
    END;

    -- Prueba 4: email duplicado
    BEGIN
        INSERT INTO authors (name, email)
        VALUES ('Autor duplicado', 'ana@example.com');
        RAISE EXCEPTION 'FALLO: email duplicado aceptado';
    EXCEPTION
        WHEN unique_violation THEN
            RAISE NOTICE 'OK 4: email duplicado rechazado';
    END;

    -- Prueba 5: autor inexistente
    BEGIN
        INSERT INTO posts (author_id, title, content)
        VALUES (-1, 'Prueba', 'Contenido');
        RAISE EXCEPTION 'FALLO: autor inexistente aceptado';
    EXCEPTION
        WHEN foreign_key_violation THEN
            RAISE NOTICE 'OK 5: autor inexistente rechazado';
    END;

    -- Prueba 6: eliminar autor con publicaciones
    BEGIN
        DELETE FROM authors
        WHERE email = 'ana@example.com';
        RAISE EXCEPTION 'FALLO: eliminacion no bloqueada';
    EXCEPTION
        WHEN foreign_key_violation THEN
            RAISE NOTICE 'OK 6: eliminacion de autor bloqueada';
    END;
END;
$$;

ROLLBACK;
5. Pruebas y resultados reales
Los resultados siguientes se verificaron mediante capturas remitidas por el estudiante. Los tiempos corresponden a las ejecuciones observadas, no a mediciones de rendimiento sistemáticas.
Verificación	Resultado observado	Tiempo
Conexión	Base miniblog, usuario postgres	42 ms
setup.sql	COMMIT satisfactorio	41 ms
Tablas	authors y posts en public	—
seed.sql	COMMIT satisfactorio	32 ms
Conteo inicial	3 autores, 3 publicaciones	40 ms
LEFT JOIN	4 filas, incluyendo un autor sin publicaciones	47 ms
Estructura	11 campos	57 ms
Restricciones	8 restricciones existentes	58 ms
Índices	4 índices existentes	54 ms
Bloque de integridad	6 mensajes OK y ROLLBACK	30 ms
Conteo final	3 autores, 3 publicaciones	36 ms


5.1. Datos y relación 1:N
ID de autor	Autor	Título	published
1	Ana Torres	Primeros pasos con Express	false
1	Ana Torres	Introduccion a node.js	true
2	Carlos Mendoza	Fundamentos de PostgreSQL	true
3	Laura Ruiz	NULL	NULL


El resultado confirma la existencia de dos publicaciones asociadas a Ana, una a Carlos y ninguna a Laura. El orden observado responde a los identificadores reales de las publicaciones. Los valores NULL de la última fila son producto del LEFT JOIN y no representan un post almacenado.
5.2. Estructura de datos
Tabla	Campo	Tipo	Admite NULL	Valor predeterminado	Identity
authors	id	integer	NO	—	YES
authors	name	text	NO	—	NO
authors	email	text	NO	—	NO
authors	bio	text	YES	—	NO
authors	created_at	timestamp with time zone	NO	now()	NO
posts	id	integer	NO	—	YES
posts	author_id	integer	NO	—	NO
posts	title	text	NO	—	NO
posts	content	text	NO	—	NO
posts	published	boolean	NO	false	NO
posts	created_at	timestamp with time zone	NO	now()	NO


5.3. Restricciones e índices
Se observaron dos claves primarias, una clave foránea, una restricción UNIQUE y cuatro restricciones CHECK. Las restricciones NOT NULL se verificaron en la consulta de estructura.
Restricción	Función
authors_email_check	Email no vacío ni compuesto solo por espacios
authors_email_key	Unicidad del email
authors_name_check	Nombre no vacío ni compuesto solo por espacios
authors_pkey	Clave primaria
fk_posts_author	FK de posts.author_id a authors.id; política RESTRICT comprobada por la prueba de eliminación
posts_content_check	Contenido no vacío ni compuesto solo por espacios
posts_pkey	Clave primaria
posts_title_check	Título no vacío ni compuesto solo por espacios


Índices comprobados: authors_email_key, authors_pkey, idx_posts_author_id y posts_pkey. Los cuatro utilizan B-tree; tres son únicos y el índice sobre posts.author_id es no único.
5.4. Pruebas positivas y negativas
Nº	Prueba	Resultado
1	Inserción válida y valores automáticos	OK
2	Nombre nulo	Rechazado por NOT NULL
3	Nombre compuesto por espacios	Rechazado por CHECK
4	Email duplicado	Rechazado por UNIQUE
5	Publicación con autor inexistente	Rechazada por FOREIGN KEY
6	Eliminación de autor con publicaciones	Rechazada por integridad referencial


Mensajes observados en pgAdmin:
NOTICE: OK 1: datos validos y valores automaticos
NOTICE: OK 2: nombre nulo rechazado
NOTICE: OK 3: nombre vacio rechazado
NOTICE: OK 4: email duplicado rechazado
NOTICE: OK 5: autor inexistente rechazado
NOTICE: OK 6: eliminacion de autor bloqueada
ROLLBACK
Resultado: 6 de 6 comprobaciones satisfactorias. Son comprobaciones SQL, no las pruebas automatizadas HTTP ejecutables mediante npm que exige la rúbrica.
5.5. Persistencia y alcance de la validación
Después de confirmar ambos scripts mediante COMMIT, los datos fueron consultados desde otro Query Tool. Tras el bloque de pruebas y ROLLBACK, el conteo volvió a mostrar tres autores y tres publicaciones. No quedaron registros adicionales según ese conteo.

No se reinició el servidor para comprobar persistencia tras un reinicio. Tampoco se ejecutaron deliberadamente por segunda vez setup.sql y seed.sql: se analizó que, con las tablas y autores iniciales existentes, el primero produciría un error de objeto existente y el segundo uno de unicidad. No se presenta ese comportamiento previsto como resultado de una prueba realizada. Los contadores de identidad pueden avanzar aun cuando se reviertan las inserciones.

Las restricciones CHECK de email, título y contenido se comprobaron en el catálogo, pero no se ensayaron individualmente con inserciones inválidas en este bloque. La validación de formato de email y demás casos de entrada de la API se abordará posteriormente.
6. Correcciones aplicadas
Las seis imágenes correspondientes a la Etapa 1 habían quedado ubicadas en etapa-02. Se corrigió su ubicación mediante PowerShell:
Move-Item -Path .\documentacion\evidencias\etapa-02\*.png -Destination .\documentacion\evidencias\etapa-01\
tree /F
La captura posterior confirmó cuatro imágenes en etapa-00, seis en etapa-01 y la carpeta etapa-02 inicialmente vacía.

Asimismo, se detectó que el editor SQL inicialmente abierto seguía conectado a postgres, aunque miniblog estaba seleccionada en el explorador. Se abrió un nuevo Query Tool y se verificó la conexión antes de ejecutar los scripts. No se observó ningún error de ejecución de setup.sql, seed.sql ni del bloque de integridad.
7. Evidencias visuales reales
Las rutas son relativas a documentacion/uso-ia.md. Las capturas fueron recuperadas de las interacciones reales y algunas fueron recortadas para reducir información ajena al proyecto; no se modificaron los resultados técnicos. Deben revisarse antes de publicar el repositorio para evitar exponer información personal o credenciales.
Etapa 0 — Evidencias recuperadas (4)
- [Corrección de la fecha de entrega](evidencias/etapa-00/01-correccion-fecha-entrega.png)
- [Estado inicial de Git](evidencias/etapa-00/02-git-status-inicial.png)
- [Archivos preparados para el commit](evidencias/etapa-00/03-archivos-preparados.png)
- [Primer commit df57991](evidencias/etapa-00/04-primer-commit-df57991.png)
Etapa 1 — Evidencias recuperadas (6)
- [Ubicación inicial de db](evidencias/etapa-01/01-ubicacion-inicial-db.png)
- [Corrección de la ubicación](evidencias/etapa-01/02-correccion-ubicacion-db.png)
- [Implementación de setup.sql](evidencias/etapa-01/03-setup-sql.png)
- [Revisión de setup.sql](evidencias/etapa-01/04-revision-setup-sql.png)
- [Implementación de seed.sql: autores](evidencias/etapa-01/05-seed-autores.png)
- [Implementación de seed.sql: publicaciones](evidencias/etapa-01/06-seed-publicaciones.png)
Etapa 2 — Evidencias de validación (6)
Evidencia 01 — Creación de la base de datos

Evidencia 02 — Verificación de la conexión

Evidencia 03 — Ejecución de setup.sql

Evidencia 04 — Tablas creadas

Evidencia 05 — Relación autores y publicaciones

Evidencia 06 — Pruebas de integridad

Total de evidencias incorporadas y observadas en el proyecto: 16. No se guardaron imágenes adicionales para cada consulta de lectura; sus resultados están registrados en el apartado 5.
8. Commit asociado
Último commit verificado: df57991 (Etapa 0).

Mensaje propuesto para el segundo commit:

feat: add PostgreSQL setup and seed scripts

Este commit incluirá los scripts validados, la documentación actualizada y las evidencias revisadas de las etapas 0 a 2.

Identificador: pendiente.

Estado: no ejecutado al momento de preparar este registro.
9. Estado de la etapa
- Etapa 1: scripts SQL implementados y ejecutados satisfactoriamente.
- Etapa 2: verificaciones de estructura, datos y seis comprobaciones de integridad realizadas; conteo final confirmado.
- Pendiente: incorporar este registro, revisar rutas y privacidad de las evidencias, y ejecutar y verificar el segundo commit.
- La etapa siguiente será la implementación de los endpoints REST mediante arrays en memoria.

### Cierre de las etapas 1 y 2

- Fecha: 1 de diciembre de 2026.
- Commit: 4ae448a.
- Mensaje: feat: add and validate PostgreSQL database schema.
- Pruebas de integridad: 6 de 6 satisfactorias.
- Registros finales: 3 autores y 3 publicaciones.
- Evidencias visuales acumuladas: 16.
- Estado posterior al commit: working tree clean.
- Etapas 1 y 2: completadas.


# ETAPA 3 — API REST mediante arrays en memoria

## Interacción 04 — Implementación de endpoints

**Fecha:** 1 de diciembre de 2026.

**Objetivo:** implementar y verificar los once
endpoints REST utilizando Node.js y Express.

### 1. Prompt real enviado a ChatGPT

Habiendo completado las etapas de planificación, implementación de los scripts SQL y verificación funcional de PostgreSQL de mi Proyecto Integrador M2 — API MiniBlog de HENRY, quiero iniciar la Etapa 3.

Necesito que actúes como desarrollador senior especializado en Node.js y Express y realices las siguientes actividades:

1. Orienta la inicialización del proyecto Node.js mediante npm y la instalación de las dependencias necesarias.
2. Implementa una arquitectura modular sencilla, separando la aplicación, el servidor, las rutas y los servicios.
3. Define arrays en memoria utilizando los campos y datos iniciales establecidos en PostgreSQL.
4. Implementa los cinco endpoints REST obligatorios de authors y los seis endpoints de posts.
5. Utiliza métodos HTTP, respuestas JSON y códigos de estado coherentes.
6. Incorpora las validaciones básicas necesarias para comprobar el funcionamiento de los endpoints y mantener la integridad de las relaciones.
7. Verifica los once endpoints mediante solicitudes HTTP y comprueba sus resultados reales.
8. Prepara la arquitectura para sustituir posteriormente los arrays por consultas SQL parametrizadas.
9. Documenta las decisiones técnicas, implementaciones, pruebas, correcciones y commit correspondiente.

Trabajaremos paso a paso, con instrucciones claras, evitando explicaciones repetitivas y complejidades innecesarias.

La documentación de la Interacción 04 deberá ser concisa, incluyendo el prompt real, una síntesis de las respuestas, los resultados comprobados y aproximadamente cuatro o cinco evidencias visuales representativas.

No dupliques innecesariamente en la documentación el código que ya estará disponible en los archivos del repositorio.

No conectes todavía Express con PostgreSQL. Esa integración corresponde a la siguiente etapa.

Mantengamos como objetivo el nivel EXCELENTE en las seis categorías de evaluación de HENRY, priorizando la eficiencia, la calidad técnica y el cumplimiento del alcance obligatorio.

### 2. Respuesta de la IA (síntesis)

ChatGPT propuso una arquitectura modular utilizando Node.js,
Express 5.3.0 y CommonJS, separando la configuración del
servidor, las rutas, los servicios y los datos en memoria.

### 3. Decisiones técnicas adoptadas

- Separar app.js de server.js.
- Implementar cinco endpoints de authors y seis de posts.
- Utilizar arrays con los campos definidos en PostgreSQL.
- Incorporar validaciones y manejo centralizado de errores.
- Utilizar async/await para facilitar la futura integración SQL.
- Impedir la eliminación de autores con publicaciones asociadas.
- Mantener PostgreSQL independiente durante esta etapa.

### 4. Implementación realizada

- app.js
- server.js
- data/store.js
- routes/authors.js
- routes/posts.js
- services/authorsService.js
- services/postsService.js
- package.json
- package-lock.json

### 5. Errores identificados y correcciones

| Error | Corrección |
|---|---|
| PowerShell bloqueó npm.ps1 | Utilización de npm.cmd |
| Código del servicio ubicado en routes | Traslado a services/authorsService.js |
| Variable reservada $PID en las pruebas | Sustitución por $postId y reinicio del servidor |

Los tres errores fueron corregidos y verificados.

### 6. Pruebas y resultados reales

Se realizaron comprobaciones mediante Node.js,
Chrome, Invoke-WebRequest e Invoke-RestMethod.

| Comprobación | Resultado |
|---|---|
| Endpoints implementados | 11/11 |
| Endpoints comprobados mediante HTTP | 11/11 |
| Pruebas negativas | 7/7 satisfactorias |
| Respuestas HTTP exitosas | 200, 201 y 204 |
| Respuestas HTTP de error | 400 y 404 |
| Autores finales en memoria | 3 |
| Publicaciones finales en memoria | 3 |

Se verificaron las operaciones CRUD, las relaciones
entre entidades, los identificadores automáticos,
el valor inicial de published y las restricciones básicas.

Las pruebas no modificaron PostgreSQL.

### 7. Evidencias visuales

- [01 - Instalación de Express](evidencias/etapa-03/01-instalacion-express.png)
- [02 - Consulta de autores](evidencias/etapa-03/02-get-authors.png)
- [03 - Consulta de publicaciones](evidencias/etapa-03/03-get-posts.png)
- [04 - Pruebas CRUD](evidencias/etapa-03/04-pruebas-crud.png)
- [05 - Pruebas negativas](evidencias/etapa-03/05-pruebas-negativas.png)

### 8. Commit asociado

Mensaje del commit:

`feat: implement and validate in-memory REST API`

Identificador: c6059f4.
Estado: commit ejecutado y verificado correctamente.

### 9. Estado de la etapa

- Fecha: 1 de diciembre de 2026.
- Implementación funcional: completada.
- Pruebas HTTP manuales: satisfactorias.
- Pruebas automatizadas: pendientes de su etapa correspondiente.
- Documentación y commit: completados.

---

# ETAPA 4 — Conexión de Express con PostgreSQL

## Interacción 05 — Configuración y verificación de la conexión

Fecha: 1 de diciembre de 2026.

### 1. Prompt real del estudiante

Habiendo completado las etapas 0, 1, 2 y 3 de mi Proyecto Integrador M2 — API MiniBlog de HENRY, quiero iniciar la Etapa 4, correspondiente a la conexión de Express con PostgreSQL.

Actualmente contamos con Node.js, Express 5.3.0, una arquitectura modular basada en CommonJS, once endpoints REST comprobados mediante HTTP, siete pruebas negativas satisfactorias y una base de datos PostgreSQL 17 denominada miniblog.

El tercer commit ha sido ejecutado y verificado con el identificador c6059f4.

Necesito que actúes como desarrollador senior especializado en Node.js, Express y PostgreSQL y realices las siguientes actividades:

1. Orienta la instalación del driver pg y las dependencias estrictamente necesarias.
2. Configura las variables de entorno para establecer una conexión segura con PostgreSQL.
3. Crea los archivos .env y .env.example, verificando que las credenciales reales estén excluidas de Git mediante .gitignore.
4. Implementa un módulo independiente de conexión utilizando Pool de pg.
5. Prepara la configuración para funcionar posteriormente en Railway, evitando incorporar credenciales directamente en el código.
6. Verifica la conexión mediante consultas SQL de lectura, comprobando la base de datos activa, la versión de PostgreSQL y los registros existentes.
7. Comprueba que Node.js pueda recuperar los tres autores y las tres publicaciones almacenadas en PostgreSQL.
8. Incorpora un manejo básico de errores de conexión y una gestión adecuada de los recursos del pool.
9. Conserva la arquitectura existente y el funcionamiento de los once endpoints en memoria hasta iniciar la siguiente etapa.
10. Documenta las decisiones técnicas, comandos, implementaciones, pruebas, errores, correcciones y commit correspondiente.

Trabajaremos paso a paso, revisando los resultados reales antes de continuar.

Mantén las explicaciones claras, concisas y orientadas al aprendizaje. Evita tareas redundantes, dependencias innecesarias y modificaciones que no estén justificadas.

Registra esta interacción como Interacción 05 en documentacion/uso-ia.md, incluyendo el prompt real, una síntesis de las respuestas y aproximadamente cuatro o cinco evidencias visuales representativas dentro de documentacion/evidencias/etapa-04/.

No expongas contraseñas, cadenas de conexión ni otras credenciales en el repositorio, las capturas o la documentación.

No consideres ninguna prueba exitosa hasta haber comprobado su ejecución.

Todavía no sustituyas los arrays por consultas SQL en los once endpoints. Esa implementación corresponde a la Etapa 5.

Mantengamos como objetivo alcanzar el nivel EXCELENTE en las seis categorías de evaluación de HENRY, priorizando la seguridad, la calidad técnica, la eficiencia y el cumplimiento del alcance obligatorio.

### 2. Respuesta de la IA (síntesis)

ChatGPT orientó la instalación del driver pg, la configuración
segura de variables de entorno y la implementación de un
módulo independiente de conexión mediante Pool.

### 3. Decisiones técnicas adoptadas

- Utilizar pg 8.23.1.
- Cargar variables de entorno mediante Node.js, sin dotenv.
- Proteger las credenciales mediante .gitignore.
- Incorporar .env.example como plantilla pública.
- Configurar un Pool con un máximo de 10 conexiones.
- Contemplar DATABASE_URL para el futuro despliegue.
- Mantener los endpoints utilizando arrays en memoria.

### 4. Implementación realizada

Archivos creados:
- db/pool.js
- .env (privado, excluido de Git)
- .env.example

Archivos actualizados:
- package.json
- package-lock.json

### 5. Pruebas y resultados reales

| Comprobación | Resultado |
|---|---|
| Instalación de pg | Correcta |
| Protección de credenciales en Git | Verificada |
| Carga de variables de entorno | Correcta |
| Acceso mediante psql | Exitoso |
| Sintaxis de pool.js | Correcta |
| Conexión desde Node.js | Exitosa |
| Base de datos | miniblog |
| Versión del servidor PostgreSQL | 17.12 |
| Autores recuperados mediante SQL | 3 |
| Publicaciones recuperadas mediante SQL | 3 |
| Endpoints GET comprobados | 5/5 HTTP 200 |

Se utilizaron consultas SQL de lectura y se cerró
el Pool al finalizar las pruebas.

No se modificaron los registros de PostgreSQL.

### 6. Incidencias y verificaciones adicionales

Se comprobó la contraseña mediante psql antes de
configurar el archivo privado .env.

No se registraron errores que impidieran la conexión
desde Node.js.

### 7. Evidencias visuales

- [01 - Instalación de pg](evidencias/etapa-04/01-instalacion-pg.png)
- [02 - Protección de credenciales](evidencias/etapa-04/02-proteccion-credenciales.png)
- [03 - Conexión Node.js y PostgreSQL](evidencias/etapa-04/03-conexion-node-postgresql.png)
- [04 - Recuperación de datos](evidencias/etapa-04/04-recuperacion-datos-postgresql.png)
- [05 - Verificación de la API REST](evidencias/etapa-04/05-verificacion-api-rest.png)

### 8. Commit asociado

Mensaje del commit:

`feat: configure and validate PostgreSQL connection pool`

Identificador: d51c4f9.
Estado: commit ejecutado y verificado correctamente.

### 9. Estado de la etapa

- Fecha: 1 de diciembre de 2026.
- Conexión con PostgreSQL: completada.
- Pruebas de conexión y lectura SQL: satisfactorias.
- Verificación básica de la API activa: satisfactoria.
- Integración SQL de endpoints: pendiente para la Etapa 5.
- Conexión en Railway: pendiente de despliegue.
- Documentación y commit: completados.

---

# ETAPA 5 — Implementación de consultas SQL reales

## Interacción 06 — Integración de la API REST con PostgreSQL

Fecha: 1 de diciembre de 2026.

### 1. Prompt real del estudiante

Habiendo completado las etapas 0, 1, 2, 3 y 4 de mi Proyecto Integrador M2 — API MiniBlog de HENRY, quiero iniciar la Etapa 5, correspondiente a la implementación de consultas SQL reales y persistencia de datos en PostgreSQL.

Actualmente contamos con Node.js, Express 5.3.0, pg 8.23.1, PostgreSQL 17.12, una arquitectura modular basada en CommonJS, once endpoints REST comprobados mediante HTTP y un módulo de conexión funcional en db/pool.js.

La base de datos miniblog contiene tres autores y tres publicaciones iniciales. Las credenciales están protegidas mediante variables de entorno y .gitignore.

El cuarto commit ha sido ejecutado y verificado con el identificador d51c4f9.

Necesito que actúes como desarrollador senior especializado en Node.js, Express, PostgreSQL y arquitectura de APIs REST, y realices las siguientes actividades:

1. Revisa la arquitectura existente y los servicios de autores y publicaciones antes de modificar el código.
2. Sustituye los arrays en memoria por consultas SQL reales mediante el módulo db/pool.js.
3. Implementa las operaciones correspondientes a los cinco endpoints de authors y los seis endpoints de posts, conservando las rutas y los métodos HTTP establecidos.
4. Utiliza consultas SQL parametrizadas con $1, $2 y los parámetros correspondientes para prevenir inyecciones SQL.
5. Utiliza SELECT, INSERT, UPDATE, DELETE, RETURNING y JOIN según corresponda.
6. Respeta los campos, tipos de datos, restricciones, valores predeterminados, claves primarias y claves foráneas definidos en setup.sql.
7. Conserva las validaciones existentes, los códigos de estado HTTP y el formato de las respuestas JSON. Gestiona los errores de PostgreSQL necesarios para mantener la integridad de los datos.
8. Mantén la separación de responsabilidades entre rutas, servicios y conexión a la base de datos.
9. Configura el inicio del servidor para utilizar las variables de entorno locales y preparar su posterior despliegue en Railway.
10. Verifica los once endpoints mediante solicitudes HTTP reales, incluyendo operaciones CRUD, consultas relacionadas y casos negativos representativos.
11. Comprueba la persistencia de los registros después de detener y reiniciar el servidor. Contrasta los resultados obtenidos mediante la API con los registros almacenados en PostgreSQL.
12. Elimina la dependencia de los arrays en memoria una vez comprobado que todos los endpoints funcionan correctamente con PostgreSQL.
13. Conserva los datos iniciales y elimina únicamente los registros temporales creados durante las pruebas.
14. Documenta las decisiones técnicas, implementaciones, pruebas, errores, correcciones y commit correspondiente.

Trabajaremos paso a paso, revisando los resultados reales antes de continuar.

No inventes campos, rutas, requisitos ni funcionalidades que no correspondan al alcance establecido. No modifiques innecesariamente los archivos que ya funcionan.

Mantén las explicaciones claras, concisas y orientadas al aprendizaje, evitando dependencias innecesarias, tareas redundantes y complejidades injustificadas.

Registra esta interacción como Interacción 06 en documentacion/uso-ia.md, incluyendo el prompt real, una síntesis de las respuestas, las decisiones adoptadas, los resultados comprobados y aproximadamente cuatro o cinco evidencias visuales representativas dentro de documentacion/evidencias/etapa-05/.

No dupliques innecesariamente en la documentación el código disponible en el repositorio.

No expongas contraseñas, cadenas de conexión ni otras credenciales. No consideres ninguna prueba exitosa hasta haber comprobado su ejecución.

Mantén las pruebas automatizadas, la documentación OpenAPI y el despliegue para sus etapas correspondientes.

Mantengamos como objetivo alcanzar el nivel EXCELENTE en las seis categorías de evaluación de HENRY, priorizando la seguridad, la integridad de los datos, la calidad técnica, la eficiencia y el cumplimiento del alcance obligatorio.

### 2. Respuesta de la IA (síntesis)

ChatGPT orientó la migración de los servicios de autores y
publicaciones desde arrays en memoria hacia PostgreSQL,
conservando la arquitectura modular y los once endpoints REST.

Se revisaron los archivos existentes antes de implementar
las modificaciones y se comprobaron los resultados mediante
consultas SQL y solicitudes HTTP reales.

### 3. Decisiones técnicas adoptadas

- Reutilizar el módulo db/pool.js.
- Utilizar funciones asíncronas con async/await.
- Implementar consultas SQL parametrizadas.
- Utilizar SELECT, INSERT, UPDATE, DELETE y RETURNING.
- Utilizar LEFT JOIN para las publicaciones relacionadas.
- Conservar las rutas y los códigos HTTP existentes.
- Gestionar los errores PostgreSQL 23505 y 23503.
- Utilizar scripts de inicio diferenciados para desarrollo
  local y producción.
- Eliminar el almacenamiento anterior en memoria después
  de verificar la migración.
- No incorporar dependencias adicionales.

### 4. Implementación realizada

Archivos modificados:
- services/authorsService.js
- services/postsService.js
- package.json

Archivo eliminado:
- data/store.js

Se conservaron las rutas, el modelo relacional, el módulo
de conexión y la configuración principal de Express.

### 5. Pruebas y resultados reales

| Comprobación | Resultado |
|---|---|
| Sintaxis de ambos servicios | Correcta |
| Recuperación SQL de autores | Satisfactoria |
| Recuperación SQL de publicaciones | Satisfactoria |
| Endpoints GET | 5/5 |
| Endpoints POST | 2/2 |
| Endpoints PUT | 2/2 |
| Endpoints DELETE | 2/2 |
| Total endpoints HTTP | 11/11 |
| Pruebas negativas | 9/9 |
| Autor sin publicaciones | Array vacío |
| Relación LEFT JOIN | Correcta |
| Persistencia después del reinicio | Verificada |
| Autores originales conservados | 3 |
| Publicaciones originales conservadas | 3 |
| Referencias a data/store en JavaScript rastreado | Ninguna |

### 6. Incidencias y correcciones

**Puerto 3000 ocupado**

Se identificó un proceso anterior de Node.js con PID 55484.
Se detuvo el proceso, se verificó la liberación del puerto
y se inició el servidor actualizado mediante npm.cmd run dev.

**Identificadores no consecutivos**

PostgreSQL asignó los ID 12 y 8 a los primeros registros
temporales. Se explicó el funcionamiento independiente de
las secuencias y que estas pueden avanzar incluso cuando
una inserción falla o se revierte.

No fue necesario modificar las secuencias.

**Contador de registros en PowerShell**

La agrupación inicial de Invoke-RestMethod produjo un
contador de 1 para cada colección, aunque se mostraban
tres registros.

Se corrigió la asignación de las respuestas y se confirmó
la existencia de tres autores y tres publicaciones.

### 7. Persistencia e integridad de datos

Se crearon mediante HTTP los registros temporales:
- Autor ID 13.
- Publicación ID 9, relacionada con el autor ID 13.

Se comprobó su almacenamiento mediante pgAdmin 4.

Después de detener y reiniciar Node.js, ambos registros
fueron recuperados satisfactoriamente mediante HTTP.

La terminal confirmó:
PERSISTENCIA VERIFICADA - OK.

Posteriormente se eliminaron los registros temporales,
conservando los seis registros originales.

### 8. Evidencias visuales

- [01 - Servicio SQL de autores](evidencias/etapa-05/01-servicio-autores-sql.png)
- [02 - Servicio SQL de publicaciones](evidencias/etapa-05/02-servicio-publicaciones-sql.png)
- [03 - Pruebas CRUD mediante HTTP](evidencias/etapa-05/03-pruebas-crud-sql.png)
- [04 - Pruebas negativas e integridad](evidencias/etapa-05/04-pruebas-negativas-integridad.png)
- [05 - Persistencia PostgreSQL](evidencias/etapa-05/05-persistencia-postgresql.png)

### 9. Commit asociado

Mensaje del commit:

`feat: migrate REST API services to PostgreSQL`

Identificador: c0e51e6.

### 10. Estado de la etapa

- Inicio: 1 de diciembre de 2026.
- Cierre técnico: 2 de diciembre de 2026.
- Migración SQL: completada.
- Once endpoints HTTP: comprobados.
- Persistencia e integridad: verificadas.
- Almacenamiento anterior en memoria: eliminado.
- Evidencias visuales: 5/5.
- Documentación y commit: completados.
- Pruebas automatizadas y despliegue: pendientes para
  sus respectivas etapas.

---

# ETAPA 6 — Validaciones y manejo de errores

## Interacción 07 — Fortalecimiento de la seguridad y calidad de la API REST

Fecha: 2 de diciembre de 2026.

### 1. Prompt real del estudiante

Habiendo completado las etapas 0, 1, 2, 3, 4 y 5 de mi Proyecto Integrador M2 — API MiniBlog de HENRY, quiero iniciar la Etapa 6, correspondiente al fortalecimiento de las validaciones, el manejo de errores y la seguridad de la API REST.

Actualmente contamos con Node.js, Express 5.3.0, pg 8.23.1, PostgreSQL 17.12 y una arquitectura modular basada en CommonJS.

Los once endpoints REST funcionan mediante consultas SQL reales y parametrizadas. Hemos comprobado las operaciones CRUD, nueve pruebas negativas, las relaciones entre autores y publicaciones mediante LEFT JOIN y la persistencia de los datos después de reiniciar el servidor.

El almacenamiento anterior mediante arrays ha sido eliminado. La base de datos conserva sus tres autores y tres publicaciones originales.

El quinto commit ha sido ejecutado y verificado con el identificador c0e51e6.

Necesito que actúes como desarrollador senior especializado en Node.js, Express, PostgreSQL, seguridad y calidad de APIs REST, y realices las siguientes actividades:
1. Revisa las validaciones existentes en routes/authors.js, routes/posts.js, services/authorsService.js, services/postsService.js y el manejo global de errores en app.js.
2. Identifica las validaciones ya implementadas y comprobadas, diferenciándolas de aquellas que todavía requieren mejoras.
3. Verifica el tratamiento de identificadores inválidos, campos obligatorios, tipos de datos incorrectos, cadenas vacías, espacios en blanco, valores nulos y límites de los identificadores INTEGER de PostgreSQL.
4. Revisa la validación del formato del correo electrónico, evitando imponer restricciones innecesarias o incompatibles con los requisitos del proyecto.
5. Comprueba el tratamiento de cuerpos JSON inválidos, solicitudes incompletas y estructuras de datos inesperadas.
6. Verifica la coherencia de los códigos HTTP 200, 201, 204, 400, 404 y 500, así como el formato de las respuestas JSON de error.
7. Revisa el manejo de los errores PostgreSQL 23505 y 23503, considerando otros errores relevantes únicamente cuando exista una justificación técnica.
8. Comprueba que los errores internos no expongan contraseñas, cadenas de conexión, consultas SQL, trazas de ejecución ni información sensible del servidor.
9. Revisa la protección contra inyección SQL y verifica que los datos proporcionados por el cliente se procesen mediante consultas parametrizadas.
10. Evalúa casos límite y posibles problemas de concurrencia que puedan afectar la integridad de los registros.
11. Implementa únicamente las mejoras necesarias, conservando la arquitectura modular, los once endpoints, el modelo relacional y el comportamiento funcional previamente comprobado.
12. Ejecuta pruebas HTTP representativas de las nuevas validaciones y comprueba que las funcionalidades existentes continúan operativas.
13. Conserva los registros originales y elimina únicamente los registros temporales generados durante las pruebas.
14. Prepara la aplicación para las pruebas automatizadas de la Etapa 7, sin anticipar innecesariamente su implementación.
15. Verifica la calidad de los cambios mediante Git, incluyendo git diff --check y git diff --cached --check, antes de ejecutar el sexto commit.
16. Documenta las decisiones técnicas, implementaciones, pruebas, errores, correcciones y commit correspondiente.
Trabajaremos paso a paso, revisando los resultados reales antes de continuar.

Antes de modificar cualquier archivo, presenta un diagnóstico breve que diferencie:
- Validaciones existentes y comprobadas.
- Validaciones existentes pendientes de comprobación.
- Mejoras realmente necesarias.
Evita duplicar validaciones, reconstruir funcionalidades que ya trabajan correctamente, instalar dependencias innecesarias o ampliar injustificadamente el alcance del proyecto.

No inventes campos, rutas, requisitos ni funcionalidades. Distingue los requisitos obligatorios de HENRY de las recomendaciones adicionales de calidad técnica.

Mantén las explicaciones claras, concisas y orientadas al aprendizaje, priorizando la eficiencia sin sacrificar la seguridad ni la calidad del código.

Registra esta interacción como Interacción 07 en documentacion/uso-ia.md, incluyendo el prompt real, una síntesis de las respuestas, las decisiones adoptadas, los resultados comprobados y aproximadamente cuatro o cinco evidencias visuales representativas dentro de documentacion/evidencias/etapa-06/.

No dupliques innecesariamente el código disponible en el repositorio.

No expongas credenciales ni información sensible. No consideres ninguna prueba exitosa hasta haber comprobado su ejecución.

Mantén las pruebas automatizadas, la documentación OpenAPI, el README y el despliegue en Railway para sus etapas correspondientes.

Mantengamos como objetivo alcanzar el nivel EXCELENTE en las seis categorías de evaluación de HENRY, priorizando el cumplimiento del alcance obligatorio, la seguridad, la integridad de los datos, la calidad técnica y la eficiencia.

### 2. Respuesta de la IA (síntesis)

ChatGPT revisó las validaciones existentes y propuso
mejoras específicas para fortalecer la seguridad,
la integridad y el manejo de errores de la API REST.

Se conservaron la arquitectura modular, las consultas
SQL parametrizadas y los once endpoints existentes.

### 3. Decisiones técnicas adoptadas

- Validar identificadores mediante cadenas de digitos
  y limites INTEGER de PostgreSQL.
- Rechazar formatos decimales, hexadecimales y cientificos.
- Validar la estructura del cuerpo JSON.
- Incorporar una validacion basica del formato del email.
- Rechazar caracteres nulos incompatibles con PostgreSQL.
- Controlar los mensajes de errores HTTP.
- Ocultar informacion interna ante errores del servidor.
- Conservar las restricciones UNIQUE y FOREIGN KEY.
- No instalar dependencias adicionales.

### 4. Implementación realizada

Archivos modificados:
- routes/authors.js
- routes/posts.js
- services/authorsService.js
- services/postsService.js
- app.js
- package.json (correccion de espacios sobrantes)

Se conservaron el modelo relacional y el modulo de
conexion db/pool.js.

### 5. Pruebas y resultados reales

| Comprobación | Resultado |
|---|---|
| Sintaxis de archivos modificados | Correcta |
| Validacion de identificadores | 12/12 |
| Validaciones de autores | 6/6 |
| Validaciones de publicaciones | 6/6 |
| JSON malformado | HTTP 400 |
| Cuerpo JSON demasiado grande | HTTP 413 |
| Codificacion no soportada | HTTP 415 |
| Ruta inexistente | HTTP 404 |
| Almacenamiento literal de texto con apostrofe | Correcto |
| Eliminacion del autor temporal | HTTP 204 |
| Regresion de endpoints GET | 5/5 |
| Fallo interno simulado | HTTP 500 |
| Proteccion de informacion interna | Verificada |
| Autores originales | 3/3 |
| Publicaciones originales | 3/3 |

### 6. Seguridad e integridad

Se conservaron las consultas SQL parametrizadas y
el manejo de los errores PostgreSQL 23505 y 23503.

Se verifico el almacenamiento literal de texto con
apostrofe sin alterar la consulta SQL.

Se evaluaron las restricciones UNIQUE y FOREIGN KEY
como mecanismos de integridad ante operaciones
concurrentes. No se realizaron pruebas de carga
ni de concurrencia simultanea.

El error HTTP 500 fue comprobado mediante un fallo
simulado en un proceso independiente, sin detener
PostgreSQL ni modificar los archivos del proyecto.

### 7. Incidencias y correcciones

- Se corrigio el espacio sobrante identificado en
  package.json durante el quinto commit.
- Git mostro una advertencia de conversion LF/CRLF
  correspondiente al entorno Windows.
- Se eliminaron los registros temporales utilizados
  durante las pruebas de esta etapa.

### 8. Evidencias visuales

- [01 - Implementación y sintaxis](evidencias/etapa-06/01-implementacion-validaciones-errores.png)
- [02 - Validación de identificadores](evidencias/etapa-06/02-validacion-identificadores-http.png)
- [03 - Validaciones de entrada](evidencias/etapa-06/03-validaciones-entrada-http.png)
- [04 - Manejo de errores y seguridad](evidencias/etapa-06/04-manejo-errores-seguridad.png)
- [05 - Regresión e integridad final](evidencias/etapa-06/05-regresion-integridad-final.png)

### 9. Commit asociado

Mensaje del commit:

`feat: strengthen API validation and error handling`

Identificador: a8d0efe.

### 10. Estado de la etapa

- Fecha: 2 de diciembre de 2026.
- Validaciones: completadas.
- Manejo global de errores: verificado.
- Seguridad SQL: comprobaciones representativas satisfactorias.
- Regresion de lectura: satisfactoria.
- Evidencias visuales: 5/5.
- Documentacion y commit: completados.
- Testing automatizado: pendiente para la Etapa 7.

---

# ETAPA 7 — Testing automatizado

## Interacción 08 — Implementación y ejecución de pruebas automatizadas

Fecha: 2 de diciembre de 2026.

### 1. Prompt real del estudiante

Habiendo completado las etapas 0, 1, 2, 3, 4, 5 y 6 de mi Proyecto Integrador M2 — API MiniBlog de HENRY, quiero iniciar la Etapa 7, correspondiente a la implementación y ejecución de pruebas automatizadas.

Actualmente contamos con Node.js, Express 5.3.0, pg 8.23.1, PostgreSQL 17.12 y una arquitectura modular basada en CommonJS.

La API dispone de once endpoints REST funcionales, consultas SQL parametrizadas, persistencia de datos, validaciones de entrada y manejo global de errores.

Durante las etapas anteriores hemos comprobado satisfactoriamente:

- Los once endpoints REST.
- Nueve pruebas negativas de integridad en la Etapa 5.
- Doce pruebas de identificadores en la Etapa 6.
- Doce pruebas de validaciones de entrada.
- Manejo de errores HTTP 400, 404, 413, 415 y 500.
- Persistencia después de reiniciar el servidor.
- Conservación de los tres autores y tres publicaciones originales.

El sexto commit ha sido ejecutado y verificado con el identificador a8d0efe.

Necesito que actúes como desarrollador senior especializado en Node.js, Express, PostgreSQL, Vitest y testing de APIs REST, y realices las siguientes actividades:

1. Revisa la arquitectura existente y la configuración actual de package.json antes de incorporar las herramientas de testing.

2. Define una estrategia de pruebas automatizadas que diferencie las pruebas unitarias de las pruebas de integración.

3. Evalúa la utilización de Vitest y Supertest, considerando su compatibilidad con nuestra arquitectura CommonJS y los requisitos oficiales de HENRY.

4. Instala únicamente las dependencias de desarrollo necesarias.

5. Organiza los archivos de pruebas dentro de una estructura clara, mantenible y coherente con el proyecto.

6. Configura los scripts correspondientes en package.json para ejecutar las pruebas automatizadas.

7. Implementa pruebas para las operaciones CRUD de autores y publicaciones, procurando cubrir los once endpoints REST.

8. Comprueba los códigos de estado HTTP y el contenido de las respuestas JSON, incluyendo las operaciones exitosas y los casos negativos representativos.

9. Incorpora pruebas de validaciones, identificadores inválidos, campos obligatorios, emails duplicados, registros inexistentes y restricciones de integridad referencial.

10. Comprueba las consultas relacionadas mediante LEFT JOIN, incluyendo autores sin publicaciones.

11. Verifica el manejo global de errores y la protección de información interna mediante fallos simulados cuando corresponda.

12. Utiliza una estrategia de aislamiento que impida modificar o eliminar los registros originales de la base de datos miniblog. Las pruebas de integración que realicen escrituras deberán utilizar una base de datos de pruebas independiente u otro mecanismo de aislamiento técnicamente justificado.

13. Evita que las pruebas dependan de identificadores autogenerados específicos, del orden accidental de ejecución o de registros temporales de ejecuciones anteriores.

14. Gestiona correctamente la inicialización, limpieza y cierre de los recursos utilizados durante las pruebas, incluyendo las conexiones de PostgreSQL.

15. Ejecuta la suite completa de pruebas y analiza los resultados reales, corrigiendo cualquier fallo identificado.

16. Evalúa la cobertura del código cuando resulte pertinente y exista una justificación técnica. No inventes porcentajes de cobertura ni requisitos mínimos que no estén establecidos en la rúbrica oficial.

17. Comprueba que las pruebas puedan ejecutarse nuevamente de manera reproducible.

18. Verifica que la aplicación principal conserve su funcionamiento y sus registros originales después de ejecutar las pruebas.

19. Revisa los cambios mediante git diff --check y git diff --cached --check antes de ejecutar el séptimo commit.

20. Documenta las decisiones técnicas, implementaciones, comandos, resultados, errores, correcciones y commit correspondiente.

Trabajaremos paso a paso, verificando los resultados reales antes de continuar.

Aprovecha las pruebas manuales realizadas durante las etapas anteriores como referencia para diseñar las pruebas automatizadas, evitando reconstruir funcionalidades que ya trabajan correctamente.

Antes de modificar cualquier archivo, presenta una estrategia breve de testing, indicando las herramientas, los archivos necesarios, el alcance de las pruebas y el mecanismo de aislamiento de la base de datos.

No inventes campos, rutas, requisitos ni funcionalidades. Diferencia claramente las exigencias oficiales de HENRY de las recomendaciones adicionales de calidad técnica.

Mantén las explicaciones claras, concisas y orientadas al aprendizaje. Prioriza la eficiencia, la calidad técnica, la seguridad y la reproducibilidad de las pruebas.

Registra esta interacción como Interacción 08 en documentacion/uso-ia.md, incluyendo el prompt real, una síntesis de las respuestas, las decisiones adoptadas, los resultados comprobados y aproximadamente cuatro o cinco evidencias visuales representativas dentro de documentacion/evidencias/etapa-07/.

Las evidencias visuales deberán incorporarse progresivamente durante la implementación y ejecución real de las pruebas, no solamente al finalizar la etapa.

No dupliques innecesariamente el código disponible en el repositorio.

No expongas credenciales ni información sensible. No consideres ninguna prueba exitosa hasta haber comprobado su ejecución.

Mantén la documentación OpenAPI, el README y el despliegue en Railway para sus etapas correspondientes.

Mantengamos como objetivo alcanzar el nivel EXCELENTE en las seis categorías de evaluación de HENRY, priorizando el cumplimiento del alcance obligatorio, la calidad técnica y la eficiencia.

### 2. Respuesta de la IA (síntesis)

ChatGPT propuso una estrategia de testing automatizado
basada en Vitest y Supertest, diferenciando las pruebas
unitarias de las pruebas de integracion.

Se aprovecho la arquitectura existente para comprobar
los servicios y los once endpoints REST sin modificar
innecesariamente el codigo de produccion.

### 3. Decisiones técnicas adoptadas

- Utilizar Vitest 5.1.2 y Supertest 7.3.2.
- Instalar ambas herramientas como dependencias de desarrollo.
- Conservar la arquitectura CommonJS.
- Utilizar archivos .mjs para las pruebas.
- Simular las consultas SQL en las pruebas unitarias.
- Ejecutar consultas SQL reales en las pruebas de integracion.
- Utilizar una base de datos independiente: miniblog_test.
- Proteger las credenciales mediante .env.test y .gitignore.
- Verificar la base de datos antes de realizar escrituras.
- Generar registros temporales independientes por prueba.
- Eliminar los registros temporales al finalizar cada prueba.
- Restaurar las simulaciones y cerrar las conexiones del Pool.

### 4. Implementación realizada

Archivos creados:

- tests/setup.mjs
- tests/services.unit.test.mjs
- tests/api.integration.test.mjs
- .env.test (archivo local excluido de Git)

Archivos modificados:

- package.json
- package-lock.json

Se reutilizo db/setup.sql para crear las tablas en
miniblog_test, sin ejecutar seed.sql.

No fue necesario modificar los servicios, las rutas,
el modelo relacional ni el manejo global de errores.

### 5. Comandos de ejecución

- npm run test:unit
- npm run test:integration
- npm test

En el entorno Windows se utilizo npm.cmd.

### 6. Pruebas y resultados reales

| Grupo de pruebas | Aprobadas |
|---|---:|
| Servicio de autores | 4/4 |
| Servicio de publicaciones | 4/4 |
| API de autores | 8/8 |
| API de publicaciones | 10/10 |
| Manejo global de errores | 2/2 |
| Total | 28/28 |

Resultados complementarios:

- Endpoints comprobados: 11/11.
- Pruebas unitarias: 8/8.
- Pruebas de integracion: 20/20.
- Pruebas fallidas: 0.
- Tasa de aprobacion: 100 %.
- Codigo de salida de npm test: 0.
- Reproducibilidad: comprobada.
- Vulnerabilidades reportadas durante la instalacion: 0.

Se comprobaron las operaciones CRUD, las validaciones,
los registros inexistentes, los emails duplicados,
la integridad referencial, las consultas relacionadas
y el manejo global de errores.

El error HTTP 500 se verifico mediante un fallo simulado.

### 7. Seguridad, aislamiento e integridad

La base de pruebas fue creada independientemente de
la base principal.

La conexion se verifico mediante current_database()
antes de ejecutar las operaciones de integracion.

En las comprobaciones posteriores a las pruebas
se obtuvieron los siguientes resultados:

| Base de datos | Autores | Publicaciones |
|---|---:|---:|
| miniblog | 3 | 3 |
| miniblog_test | 0 | 0 |

Se verificaron los identificadores originales mediante
la API principal y la limpieza de la base de pruebas
mediante pgAdmin.

El archivo .env.test permanece excluido de Git.

### 8. Incidencias y correcciones

- La instalacion de dependencias se ejecuto dos veces.
  La segunda ejecucion confirmo que estaban actualizadas.
- Se intento crear archivos que ya existian.
  Se conservaron los archivos existentes.
- Se introdujo una variable de entorno en PowerShell
  en lugar de editar .env.test. Se corrigio el procedimiento.
- Vitest reporto inicialmente No test suite found in file
  porque el archivo solo contenia las importaciones.
- Se completo el codigo y se ejecutaron nuevamente
  las ocho pruebas unitarias con resultados satisfactorios.
- Posteriormente se ejecutaron las veinte pruebas de
  integracion y la suite completa sin fallos.

### 9. Alcance y limitaciones

Se aprobaron las 28 pruebas automatizadas y se
comprobaron los once endpoints REST.

No se incorporaron herramientas adicionales de
medicion de cobertura de codigo.

El 100 % de pruebas aprobadas no representa
necesariamente el 100 % de cobertura del codigo.

### 10. Evidencias visuales

- [01 - Instalación de Vitest y Supertest](evidencias/etapa-07/01-instalacion-vitest-supertest.png)
- [02 - Base de datos de pruebas](evidencias/etapa-07/02-base-datos-pruebas.png)
- [03 - Pruebas unitarias](evidencias/etapa-07/03-pruebas-unitarias-vitest.png)
- [04 - Pruebas de integración](evidencias/etapa-07/04-pruebas-integracion-vitest.png)
- [05 - Suite completa e integridad](evidencias/etapa-07/05-suite-completa-integridad.png)

### 11. Commit asociado

Mensaje del commit:

`test: add automated unit and integration tests`

Identificador:  1c1fe42.

### 12. Estado de la etapa

- Fecha: 2 de diciembre de 2026.
- Testing unitario: completado.
- Testing de integracion: completado.
- Suite automatizada: 28/28 pruebas aprobadas.
- Aislamiento e integridad: comprobados.
- Evidencias visuales: 5/5.
- Documentacion y commit: completados.
- OpenAPI y README: pendientes para la Etapa 8.
- Despliegue: pendiente para la Etapa 9.
---

# ETAPA 8 — Documentación OpenAPI y README

## Interacción 09 — Documentación técnica de la API

Fecha: 2 de diciembre de 2026.

### 1. Prompt real del estudiante

Habiendo completado las etapas 0, 1, 2, 3, 4, 5, 6 y 7 de mi Proyecto Integrador M2 — API MiniBlog de HENRY, quiero iniciar la Etapa 8, correspondiente a la documentación técnica de la API mediante OpenAPI y la elaboración del README.md.

Actualmente contamos con Node.js, Express 5.3.0, pg 8.23.1, PostgreSQL 17.12, Vitest 5.1.2, Supertest 7.3.2 y una arquitectura modular basada en CommonJS.

El proyecto cuenta con los siguientes resultados comprobados:
- Once endpoints REST funcionales: cinco de autores y seis de publicaciones.
- Operaciones CRUD mediante consultas SQL reales y parametrizadas.
- Modelo relacional con claves primarias, claves foráneas, restricciones e índices.
- Validaciones de entrada y manejo global de errores.
- Consultas relacionadas mediante LEFT JOIN.
- Persistencia de datos después de reiniciar el servidor.
- Ocho pruebas unitarias aprobadas.
- Veinte pruebas de integración aprobadas.
- Suite completa de 28 pruebas automatizadas ejecutadas satisfactoriamente mediante npm test, con código de salida 0.
- Base de datos de pruebas independiente denominada miniblog_test.
- Conservación de los tres autores y tres publicaciones originales en la base principal miniblog.
- Credenciales protegidas mediante variables de entorno y .gitignore.
- Documentación progresiva del uso de inteligencia artificial y evidencias visuales reales.
El séptimo commit ha sido ejecutado y verificado con el identificador 1c1fe42.

Necesito que actúes como desarrollador senior especializado en Node.js, Express, PostgreSQL, APIs REST, OpenAPI, Swagger y documentación técnica de software, y realices las siguientes actividades:
1. Revisa la consigna, los requisitos y las seis categorías de evaluación de HENRY, prestando especial atención a los criterios correspondientes a la documentación técnica.
2. Revisa la arquitectura, los archivos existentes, las rutas, los servicios, el modelo relacional, las validaciones, las respuestas JSON y los scripts disponibles en package.json antes de elaborar la documentación.
3. Define una estrategia breve para implementar OpenAPI y README.md, diferenciando los requisitos obligatorios de HENRY de las recomendaciones adicionales de calidad técnica.
4. Evalúa la versión de OpenAPI y las herramientas necesarias para documentar y visualizar nuestra API, verificando su compatibilidad con Express y CommonJS.
5. Implementa una especificación OpenAPI válida que documente los once endpoints REST existentes:
   Autores:
   - GET /authors
   - GET /authors/{id}
   - POST /authors
   - PUT /authors/{id}
   - DELETE /authors/{id}
   Publicaciones:
   - GET /posts
   - GET /posts/{id}
   - GET /posts/author/{authorId}
   - POST /posts
   - PUT /posts/{id}
   - DELETE /posts/{id}
6. Documenta los parámetros de ruta, los cuerpos de las solicitudes, los campos obligatorios y opcionales, los tipos de datos, las restricciones, los valores predeterminados y las estructuras de respuesta.
7. Define esquemas reutilizables para autores, publicaciones, solicitudes y respuestas de error mediante components/schemas, evitando duplicaciones innecesarias.
8. Documenta correctamente las respuestas HTTP 200, 201, 204, 400, 404, 413, 415 y 500 únicamente donde corresponda al comportamiento real de la aplicación.
9. Incluye ejemplos JSON coherentes con los campos, las validaciones y el modelo relacional implementado.
10. Documenta la consulta de publicaciones por autor, incluyendo la estructura del autor relacionado, el comportamiento cuando no tiene publicaciones y la respuesta cuando el autor no existe.
11. Implementa una interfaz interactiva mediante Swagger UI, si corresponde a la consigna o aporta valor técnico justificado, conservando los once endpoints funcionales.
12. Verifica la validez de la especificación OpenAPI y comprueba que la documentación coincida con el comportamiento real de la API mediante solicitudes representativas.
13. Elabora un README.md profesional, claro, completo y reproducible, que incluya:
- Nombre y descripción del proyecto.
- Objetivo y alcance funcional.
- Tecnologías utilizadas.
- Arquitectura y estructura de carpetas.
- Modelo de datos y relaciones entre autores y publicaciones.
- Requisitos previos de instalación.
- Instalación de dependencias.
- Configuración de las variables de entorno.
- Creación de la base de datos miniblog.
- Ejecución de db/setup.sql y db/seed.sql.
- Instrucciones para iniciar la aplicación localmente.
- Tabla de los once endpoints REST.
- Ejemplos representativos de solicitudes y respuestas.
- Validaciones, manejo de errores y seguridad.
- Acceso a la documentación OpenAPI y Swagger UI, según corresponda.
- Creación y configuración de miniblog_test.
- Configuración segura del archivo .env.test.
- Instrucciones para ejecutar las pruebas unitarias, de integración y la suite completa.
- Resultados reales de las 28 pruebas automatizadas.
- Enlace relativo a documentacion/uso-ia.md.
- Autoría y contexto académico del proyecto.
- Estado del despliegue.
14. Comprueba que las instrucciones del README permitan a otro desarrollador o evaluador configurar, ejecutar y probar el proyecto desde un repositorio recién clonado.
15. Mantén diferenciados README.md y documentacion/uso-ia.md. El README debe explicar el proyecto y su utilización, mientras que uso-ia.md debe registrar el proceso real de colaboración con inteligencia artificial.
16. Prepara la documentación para el posterior despliegue en Railway, sin inventar URLs públicas ni presentar como realizado un despliegue que todavía está pendiente.
17. Evita exponer contraseñas, cadenas de conexión, credenciales, información interna o datos sensibles en la documentación y los ejemplos.
18. Ejecuta nuevamente las 28 pruebas automatizadas mediante npm test para comprobar que la incorporación de la documentación no afecte el funcionamiento de la API.
19. Conserva los tres autores y las tres publicaciones originales. Elimina únicamente los registros temporales que pudieran generarse durante las verificaciones.
20. Revisa los cambios mediante git diff --check y git diff --cached --check antes de ejecutar el octavo commit.
21. Documenta las decisiones técnicas, implementaciones, verificaciones, resultados, errores, correcciones y commit correspondiente.
Trabajaremos paso a paso, revisando los resultados reales antes de continuar.

Antes de modificar cualquier archivo, presenta una estrategia breve que indique:
- Requisitos de documentación establecidos por HENRY.
- Herramientas y dependencias necesarias.
- Archivos que debemos crear o modificar.
- Estructura de la especificación OpenAPI.
- Estructura del README.md.
- Procedimiento de validación y comprobación.
No inventes campos, rutas, funcionalidades, requisitos, códigos de respuesta ni resultados que no correspondan al comportamiento real de nuestra aplicación.

Evita modificar innecesariamente los servicios, las rutas, el modelo relacional y las pruebas automatizadas que ya funcionan correctamente.

Mantén las explicaciones claras, concisas y orientadas al aprendizaje, priorizando la eficiencia, la precisión técnica y la calidad de la documentación.

Registra esta interacción como Interacción 09 en documentacion/uso-ia.md, incluyendo el prompt real, una síntesis de las respuestas, las decisiones adoptadas, los resultados comprobados y aproximadamente cuatro o cinco evidencias visuales representativas dentro de documentacion/evidencias/etapa-08/.

Las evidencias visuales deberán incorporarse progresivamente durante la implementación y las verificaciones reales, no solamente al finalizar la etapa.

No dupliques innecesariamente el código disponible en el repositorio.

No fabriques evidencias ni consideres ninguna prueba exitosa hasta haber comprobado su ejecución.

Mantén el despliegue en Railway, la verificación pública de la API y la incorporación de la URL definitiva para la Etapa 9.

Mantengamos como objetivo alcanzar el nivel EXCELENTE en las seis categorías de evaluación de HENRY, priorizando el cumplimiento del alcance obligatorio, la precisión de la documentación, la seguridad, la reproducibilidad y la calidad técnica del proyecto.

### 2. Respuesta de la IA (síntesis)

ChatGPT propuso una estrategia de documentacion
tecnica basada en OpenAPI 3.0.3, Swagger UI Express
y un README reproducible.

Se revisaron las capturas oficiales de la consigna,
el entregable final y las seis categorias de la
rubrica de evaluacion de HENRY.

Tambien se revisaron las rutas, servicios, scripts SQL,
configuracion de Express y comandos de package.json
para documentar el comportamiento real de la API.

### 3. Decisiones técnicas adoptadas

- Utilizar OpenAPI 3.0.3 en formato JSON.
- Documentar los once endpoints REST existentes.
- Definir esquemas reutilizables para solicitudes,
  respuestas y errores.
- Utilizar Swagger UI Express como dependencia
  de produccion.
- Validar la especificacion mediante Redocly CLI.
- Utilizar una URL relativa para permitir el
  funcionamiento local y posteriormente en Railway.
- Mantener separados README.md y uso-ia.md.
- Conservar la arquitectura y las pruebas existentes.
- Posponer el extra credit de comentarios.
- Mantener el despliegue para la Etapa 9.

### 4. Implementación realizada

Archivos creados:

- documentacion/openapi.json
- README.md
- documentacion/evidencias/etapa-08/

Archivos modificados:

- app.js
- package.json
- package-lock.json
- documentacion/uso-ia.md

Se incorporaron dos rutas de documentacion:

- GET /openapi.json
- /api-docs/

No se modificaron las rutas funcionales, los servicios,
el modelo relacional ni las pruebas automatizadas.

### 5. Validación de OpenAPI

Comando utilizado:

npx.cmd --yes @redocly/cli@latest lint --extends minimal documentacion/openapi.json

Resultado real:

- Especificacion OpenAPI 3.0.3 valida.
- Tiempo de validacion: 42 ms.
- Once operaciones REST documentadas.
- Swagger UI operativo en el navegador.

URL local de Swagger UI:

http://localhost:3000/api-docs/

URL local de la especificacion:

http://localhost:3000/openapi.json

### 6. Comprobaciones HTTP desde Swagger

| Solicitud | Resultado |
|---|---|
| GET /authors | HTTP 200 |
| GET /posts/author/1 | HTTP 200 |

La primera consulta devolvio los tres autores
originales.

La segunda devolvio las dos publicaciones de Ana
Torres, incluyendo el objeto author relacionado.

Se comprobo la correspondencia entre las respuestas
reales y la documentacion en ambas consultas.

### 7. Elaboración del README

Se incorporaron los siguientes apartados:

- Descripcion y alcance del proyecto.
- Tecnologias y requisitos.
- Arquitectura y modelo relacional.
- Instalacion y configuracion local.
- Variables de entorno.
- Scripts SQL de setup y seed.
- Once endpoints REST.
- Ejemplos de solicitudes y respuestas.
- Validaciones y manejo de errores.
- OpenAPI y Swagger UI.
- Configuracion de la base de pruebas.
- Ejecucion de las pruebas automatizadas.
- Resultados comprobados durante la Etapa 7.
- Registro del uso de inteligencia artificial.
- Autoría y contexto academico.
- Estado del despliegue.

Se verifico la visualizacion del README mediante
la vista previa Markdown de Visual Studio Code.

### 8. Pruebas de regresión e integridad

Se ejecuto nuevamente npm test despues de incorporar
la documentacion interactiva.

La captura final muestra las veinte pruebas de
integracion aprobadas y el codigo de salida 0.

Las ocho pruebas unitarias no aparecen en la zona
visible de dicha captura.

| Base de datos | Autores | Publicaciones |
|---|---:|---:|
| miniblog | 3 | 3 |
| miniblog_test | 0 | 0 |

Se verifico tambien el acceso HTTP al archivo
OpenAPI y la conservacion de las cantidades
originales de registros.

### 9. Incidencias y correcciones

Durante la instalacion de Swagger UI Express,
npm mostro una advertencia relacionada con el
script postinstall de @scarf/scarf.

No se autorizo dicho script adicional.

La instalacion finalizo con cero vulnerabilidades
reportadas en ese momento.

Git mostro una advertencia de conversion LF/CRLF.

La advertencia no impidio la ejecucion de la API.

### 10. Evidencias visuales

- [01 - Validación OpenAPI](evidencias/etapa-08/01-validacion-openapi.png)
- [02 - Swagger UI](evidencias/etapa-08/02-swagger-ui-endpoints.png)
- [03 - Consulta relacionada](evidencias/etapa-08/03-swagger-consulta-relacionada.png)
- [04 - README y documentación](evidencias/etapa-08/04-readme-documentacion.png)
- [05 - Regresión e integridad](evidencias/etapa-08/05-regresion-integridad.png)

### 11. Alcance y limitaciones

La documentacion OpenAPI fue validada formalmente.

Se comprobaron solicitudes representativas
mediante Swagger UI.

No se ha realizado todavia una instalacion
independiente desde un repositorio recien clonado.

La URL publica, URL interna y configuracion
definitiva de Railway quedan pendientes para
la Etapa 9.

### 12. Commit asociado

Mensaje propuesto:

`docs: add OpenAPI specification, Swagger UI and README`

Identificador: pendiente.

### 13. Estado de la etapa

- Fecha: 2 de diciembre de 2026.
- OpenAPI: completado y validado.
- Swagger UI: operativo.
- README: implementado.
- Pruebas de regresion: ejecutadas.
- Evidencias visuales: 5/5.
- Documentacion y commit: en proceso de cierre.
- Deployment: pendiente para la Etapa 9.

---