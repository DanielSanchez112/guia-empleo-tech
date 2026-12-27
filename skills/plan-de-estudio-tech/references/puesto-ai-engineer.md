# AI engineer

Integra modelos de IA en productos reales. No es lo mismo que investigar o entrenar modelos.

**Antes de empezar:** necesitas saber programar y crear una API. Si aún no, completa las bases de [backend](puesto-backend.md).

## Bases

Sigue el orden: cada tema prepara el siguiente.

- [ ] **1. Llamar a un modelo**
  - **Aprende:** mensajes, tokens, límite de contexto, streaming, errores y reintentos
  - **Practica:** un programa que resuma un texto y registre tokens y tiempo
  - **Listo cuando:** la clave está fuera del código y calculas el costo de cada llamada
- [ ] **2. Instrucciones y salidas estructuradas**
  - **Aprende:** contexto, ejemplos, criterios claros y esquemas JSON
  - **Practica:** extrae fecha, monto y proveedor de 20 facturas ficticias
  - **Listo cuando:** tu código valida cada respuesta y maneja las inválidas
- [ ] **3. Evaluaciones**
  - **Aprende:** casos de prueba, revisión por código, por personas y por modelos
  - **Practica:** mide el extractor con las 20 facturas
  - **Listo cuando:** comparas dos versiones con números, no por impresión
- [ ] **4. Uso de herramientas**
  - **Aprende:** definir herramientas, validar argumentos y devolver resultados o errores
  - **Practica:** un asistente que consulte el estado de un pedido ficticio
  - **Listo cuando:** tu código, no el modelo, decide si el usuario tiene permiso
- [ ] **5. RAG**
  - **Aprende:** división de textos, embeddings, búsqueda por palabras y semántica, citas
  - **Practica:** busca en 10 documentos públicos
  - **Listo cuando:** mides por separado si encontró el texto correcto y si respondió bien

## Para destacar

- [ ] **MCP**
  - **Aprende:** servidores, clientes, herramientas y recursos
  - **Practica:** un servidor de solo lectura para tus documentos
  - **Listo cuando:** funciona desde un cliente compatible y limita lo que expone
- [ ] **Agentes**
  - **Aprende:** ciclos, límites de pasos, memoria y aprobación humana
  - **Practica:** una tarea de varios pasos con herramientas
  - **Listo cuando:** se detiene por límite y pide permiso antes de una acción irreversible
- [ ] **Seguridad**
  - **Aprende:** inyección de instrucciones, fuga de datos y permisos mínimos
  - **Practica:** esconde una orden falsa en un documento y prueba tu asistente
  - **Listo cuando:** aunque el modelo obedezca, no puede causar un daño importante
- [ ] **Operación**
  - **Aprende:** latencia, caché, elección de modelo y registro de llamadas
  - **Practica:** reduce el costo de un flujo y repite las evaluaciones
  - **Listo cuando:** muestras el ahorro y su efecto en la calidad

## Errores comunes

- Empezar con varios agentes. Prueba antes una sola llamada bien medida.
- Confiar en una demo con cinco preguntas fáciles.
- Enviar datos personales o de tu empresa sin autorización.

## Recursos

- [Claude Platform 101](https://academy.claude.com/courses/claude-platform-101)
- [Tool use](https://academy.claude.com/courses/tool-use-with-the-messages-api)
- [Introduction to evals](https://academy.claude.com/courses/introduction-to-evals)
- [Build an MCP server](https://academy.claude.com/courses/build-an-mcp-server)
- [Documentación de MCP](https://modelcontextprotocol.io/)
- [Riesgos de aplicaciones con IA, OWASP](https://genai.owasp.org/)
- [pgvector: búsqueda vectorial en PostgreSQL](https://github.com/pgvector/pgvector)
