# QA

Encuentra riesgos y fallas antes de que lleguen a los usuarios, con pruebas manuales y automatizadas.

**Antes de empezar:** no necesitas programar para las primeras etapas, pero sí para automatizar.

## Bases

Sigue el orden: cada tema prepara el siguiente.

- [ ] **1. Diseño de pruebas**
  - **Aprende:** casos válidos e inválidos, límites, tablas de decisión y riesgo
  - **Practica:** escribe casos para un campo de edad que acepta de 18 a 65
  - **Listo cuando:** incluyes 17, 18, 65, 66, vacío, texto y decimales
- [ ] **2. Pruebas exploratorias**
  - **Aprende:** sesiones con objetivo, tiempo y notas
  - **Practica:** explora 30 minutos una aplicación de demostración
  - **Listo cuando:** tus notas explican qué probaste y qué faltó
- [ ] **3. Reportes de fallas**
  - **Aprende:** pasos, resultado esperado, resultado real, entorno y evidencia
  - **Practica:** reporta tres fallas
  - **Listo cuando:** otra persona las reproduce sin preguntarte
- [ ] **4. Web y APIs**
  - **Aprende:** HTTP, JSON, códigos de estado y herramientas del navegador
  - **Practica:** prueba una API de demostración con datos válidos e inválidos
  - **Listo cuando:** distingues si la falla parece estar en la interfaz o en la API
- [ ] **5. SQL básico**
  - **Aprende:** consultas, filtros y joins
  - **Practica:** comprueba en una base de prueba que una acción guardó lo correcto
  - **Listo cuando:** verificas datos sin modificarlos
- [ ] **6. Git y un lenguaje** (TypeScript, Python o Java)
  - **Aprende:** variables, funciones, condiciones, listas y ramas
  - **Practica:** un programa que revise una lista de correos
  - **Listo cuando:** lees un error y encuentras la línea que lo causa

## Para destacar

- [ ] **Automatización de interfaz**
  - **Aprende:** localizadores por rol, esperas automáticas y datos aislados
  - **Practica:** automatiza un inicio de sesión de demostración con Playwright
  - **Listo cuando:** pasa 20 veces seguidas sin esperas fijas
- [ ] **Automatización de APIs**
  - **Aprende:** estado, contenido, permisos y contratos
  - **Practica:** automatiza crear, leer y borrar un recurso
  - **Listo cuando:** cada prueba prepara y limpia sus datos
- [ ] **CI/CD**
  - **Aprende:** ejecutar pruebas en cada cambio y guardar evidencia
  - **Practica:** conecta tus pruebas a GitHub Actions
  - **Listo cuando:** una falla deja captura o traza para investigarla
- [ ] **Carga, accesibilidad y seguridad básica**
  - **Aprende:** percentiles, uso con teclado y permisos
  - **Practica:** solo en tu proyecto o en un sitio que lo autorice
  - **Listo cuando:** cada prueba tiene un objetivo y un límite acordados

## Proyecto: plan de calidad de una tienda

Demuestra criterio, comunicación y automatización. Usa una tienda de demostración creada para practicar.

1. Enumera riesgos y ordénalos por impacto y probabilidad.
2. Escribe un plan de una página: qué pruebas, qué no y por qué.
3. Diseña 20 casos para búsqueda, carrito y compra.
4. Haz dos sesiones exploratorias y reporta las fallas.
5. Automatiza cinco casos importantes y ejecútalos en CI.
6. Redacta una recomendación: publicar o no publicar.

**Terminado cuando:**

- [ ] Cada caso se relaciona con un riesgo
- [ ] Las fallas se reproducen con tus pasos
- [ ] Las pruebas funcionan en cualquier orden
- [ ] La recomendación menciona lo que no se probó

## Repaso para entrevistas

Responde en voz alta antes de abrir cada respuesta.

<details>
<summary>¿Cómo probarías una pantalla de inicio de sesión?</summary>

Empiezo por el acceso correcto y los errores. Sigo con límites de intentos, recuperación, cierre de sesión y permisos. Después reviso teclado, celular y problemas de red, según el riesgo.

</details>

<details>
<summary>¿Qué diferencia hay entre severidad y prioridad?</summary>

La severidad mide el daño; la prioridad, qué tan pronto se corrige. Un error ortográfico en el nombre de la empresa es poco severo, pero puede ser urgente.

</details>

<details>
<summary>¿Qué automatizarías primero y qué no?</summary>

Primero, lo importante, estable y repetitivo. Dejo como manual lo que cambia mucho, se usa una vez o requiere criterio visual. Pruebo en API lo que no necesita interfaz.

</details>

<details>
<summary>¿Qué haces con una prueba que falla a veces?</summary>

La investigo: puede haber datos compartidos, tiempos o una falla real. Si bloquea al equipo, la separo con responsable y fecha. Repetirla hasta que pase solo oculta el problema.

</details>

<details>
<summary>¿Cómo decides si una versión puede salir?</summary>

Presento los riesgos cubiertos, las fallas abiertas y lo que no se probó, con una recomendación. La decisión final suele ser compartida con producto e ingeniería.

</details>

## Errores comunes

- Automatizar todo desde la interfaz. Es más lento y frágil que combinar niveles.
- Escribir «no funciona» en un reporte.
- Probar seguridad o carga en sitios ajenos sin permiso.

## Recursos

- [Introducción a Playwright](https://playwright.dev/docs/intro)
- [Buenas prácticas de Playwright](https://playwright.dev/docs/best-practices)
- [Documentación de Selenium](https://www.selenium.dev/documentation/)
- [HTTP en MDN](https://developer.mozilla.org/es/docs/Web/HTTP)
- [Material de estudio de ISTQB](https://istqb.org/)
