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
