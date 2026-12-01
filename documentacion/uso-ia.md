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

No se ejecutaron nuevas pruebas de software durante esta interacción, debido a que corresponde a una etapa de planificación.

La revisión del contenido del archivo y la comprobación del estado del repositorio permanecen pendientes.

### 4.8. Correcciones aplicadas

Se sustituyó el cronograma distribuido por días por una estrategia de desarrollo continuo orientada a finalizar el proyecto lo antes posible.

### 4.9. Commit asociado

**Mensaje propuesto:**

`docs: initialize project planning and AI usage log`

**Identificador:** pendiente.

**Estado:** commit todavía no ejecutado.

### 4.10. Estado de la etapa

Pendiente de verificar el registro inicial y realizar el primer commit.

---