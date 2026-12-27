# Backend

Construye las APIs, la lógica y las bases de datos que hacen funcionar una aplicación.

**Antes de empezar:** no necesitas experiencia previa. Elige un solo lenguaje y quédate con él durante toda la ruta.

## Bases

Sigue el orden: cada tema prepara el siguiente.

- [ ] **1. Un lenguaje a fondo** (TypeScript, Python, Java o Go)
  - **Aprende:** tipos, funciones, colecciones, errores, módulos y código asíncrono
  - **Practica:** un programa de terminal que lea un CSV de gastos y sume por categoría
  - **Listo cuando:** maneja un archivo vacío o una fila inválida sin detenerse de golpe
- [ ] **2. Git**
  - **Aprende:** commits, ramas, conflictos y pull requests
  - **Practica:** provoca un conflicto entre dos ramas y resuélvelo
  - **Listo cuando:** cada commit explica un solo cambio
- [ ] **3. HTTP y APIs REST**
  - **Aprende:** métodos, códigos de estado, cabeceras, paginación e idempotencia
  - **Practica:** una API de tareas con crear, listar, editar y borrar
  - **Listo cuando:** sabes cuándo responder 400, 401, 403, 404, 409 y 500
- [ ] **4. SQL**
  - **Aprende:** joins, agrupaciones, claves, restricciones, índices y transacciones
  - **Practica:** guarda las tareas en PostgreSQL y revisa una consulta con `EXPLAIN ANALYZE`
  - **Listo cuando:** explicas por qué una consulta usa o no un índice
- [ ] **5. Seguridad básica**
  - **Aprende:** hash de contraseñas, sesiones o tokens, permisos, validación y consultas parametrizadas
  - **Practica:** agrega usuarios a tu API
  - **Listo cuando:** una prueba demuestra que nadie lee ni edita tareas ajenas
- [ ] **6. Pruebas automatizadas**
  - **Aprende:** pruebas unitarias y de integración
  - **Practica:** prueba tu API contra una base de datos de prueba
  - **Listo cuando:** si rompes una regla importante, falla una prueba

## Para destacar

- [ ] **Docker y CI/CD**
  - **Aprende:** imágenes, variables de entorno y automatización
  - **Practica:** ejecuta las pruebas en cada pull request
  - **Listo cuando:** otra persona levanta tu proyecto con las instrucciones del README
- [ ] **Un proveedor de nube**
  - **Aprende:** cómputo, base de datos, permisos y secretos
  - **Practica:** despliega tu API y activa primero una alerta de gasto
  - **Listo cuando:** puedes volver a la versión anterior
- [ ] **Colas y trabajos en segundo plano**
  - **Aprende:** reintentos con espera creciente, idempotencia y mensajes fallidos
  - **Practica:** envía una notificación fuera de la petición principal
  - **Listo cuando:** procesar dos veces el mismo mensaje no duplica el resultado
- [ ] **Observabilidad**
  - **Aprende:** registros estructurados, métricas, trazas y percentiles
  - **Practica:** mide la latencia p95 de un endpoint
  - **Listo cuando:** encuentras un error a partir de su identificador de petición

## Proyecto: API de reservas

Demuestra datos, permisos y concurrencia, tres temas frecuentes en el trabajo real.

1. Modela usuarios, espacios y reservas.
2. Crea los endpoints y documenta la API con OpenAPI.
3. Agrega usuarios y dos permisos: cliente y administrador.
4. Evita reservas encimadas con una restricción de la base de datos, no solo con código.
5. Agrega pruebas y ejecútalas en CI.
6. Despliega y escribe el README con tus decisiones.

**Terminado cuando:**

- [ ] Veinte peticiones simultáneas por el mismo horario crean una sola reserva
- [ ] Un cliente no puede ver reservas ajenas
- [ ] El proyecto se levanta desde cero con el README

## Repaso para entrevistas

Responde en voz alta antes de abrir cada respuesta.

<details>
<summary>¿Cuándo ayuda un índice y cuándo estorba?</summary>

Ayuda a encontrar pocas filas entre muchas. Estorba si casi no se usa, porque ocupa espacio y hace más lentas las escrituras. En tablas pequeñas o consultas que leen casi todo, la base puede ignorarlo.

</details>

<details>
<summary>¿Qué diferencia hay entre autenticación y autorización?</summary>

La autenticación comprueba quién eres; la autorización, qué puedes hacer. Un 401 indica que falta una identidad válida y un 403 que no tienes permiso.

</details>

<details>
<summary>¿Qué haces si un webhook llega dos veces?</summary>

Verifico la firma, guardo el identificador del evento con una restricción única y proceso solo si es nuevo. Respondo rápido y dejo el trabajo pesado en una cola.

</details>

<details>
<summary>¿Cómo encuentras la causa de una API lenta?</summary>

Mido primero: qué endpoint, desde cuándo y en qué percentil. Luego separo el tiempo de base de datos, servicios externos y código. Cambio una cosa y vuelvo a medir.

</details>

<details>
<summary>¿Cuándo usarías SQL y cuándo NoSQL?</summary>

SQL por defecto si hay relaciones, transacciones o consultas variadas. NoSQL si el acceso es conocido y simple, o si el volumen o la forma de los datos lo justifican. La respuesta depende de las consultas, no de la moda.

</details>

## Errores comunes

- Aprender tres frameworks a la vez. Termina un proyecto con uno.
- Validar solo en el frontend. El servidor debe validar todo lo que recibe.
- Subir contraseñas o claves a Git. Usa variables de entorno y cambia cualquier clave expuesta.

## Recursos

- [Aprender Node.js](https://nodejs.org/en/learn)
- [Tutorial de Python](https://docs.python.org/es/3/tutorial/)
- [HTTP en MDN](https://developer.mozilla.org/es/docs/Web/HTTP)
- [Tutorial de PostgreSQL](https://www.postgresql.org/docs/current/tutorial.html)
- [Índices en PostgreSQL](https://www.postgresql.org/docs/current/indexes.html)
- [Guías de seguridad de OWASP](https://cheatsheetseries.owasp.org/)
