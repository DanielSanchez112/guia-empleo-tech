# Frontend

Construye la parte de una web o aplicación que las personas ven y usan.

**Antes de empezar:** no necesitas experiencia previa. Aprende JavaScript antes que React.

## Bases

Sigue el orden: cada tema prepara el siguiente.

- [ ] **1. HTML semántico**
  - **Aprende:** encabezados, listas, enlaces, botones, formularios y etiquetas
  - **Practica:** un formulario de contacto sin estilos
  - **Listo cuando:** puedes llenarlo y enviarlo solo con el teclado
- [ ] **2. CSS**
  - **Aprende:** modelo de caja, flexbox, grid, unidades y media queries
  - **Practica:** copia el diseño de una tarjeta y de una página de inicio
  - **Listo cuando:** se ve bien a 320 px y en escritorio, sin desplazamiento horizontal
- [ ] **3. JavaScript**
  - **Aprende:** funciones, arreglos, objetos, módulos, eventos, promesas y `async/await`
  - **Practica:** una lista de tareas sin framework que se guarde en el navegador
  - **Listo cuando:** explicas cada línea y encuentras errores con las herramientas del navegador
- [ ] **4. Git**
  - **Aprende:** commits, ramas y pull requests
  - **Practica:** publica tu lista de tareas
  - **Listo cuando:** puedes deshacer un cambio sin perder el resto
- [ ] **5. React u otro framework**
  - **Aprende:** componentes, props, estado, listas, formularios y efectos
  - **Practica:** rehaz la lista de tareas con componentes
  - **Listo cuando:** no guardas en el estado algo que puedes calcular
- [ ] **6. Consumir una API**
  - **Aprende:** `fetch`, códigos de estado, cancelación y caché
  - **Practica:** un buscador con una API pública
  - **Listo cuando:** muestra carga, error, vacío y resultados

## Para destacar

- [ ] **TypeScript**
  - **Aprende:** tipos de props, uniones y datos de una API
  - **Practica:** migra tu buscador
  - **Listo cuando:** compila en modo estricto sin usar `any` para ocultar errores
- [ ] **Accesibilidad**
  - **Aprende:** foco, contraste, nombres accesibles y mensajes de error
  - **Practica:** recorre tu proyecto con teclado y lector de pantalla
  - **Listo cuando:** completas la tarea principal sin usar el ratón
- [ ] **Pruebas**
  - **Aprende:** pruebas de componentes y de extremo a extremo
  - **Practica:** automatiza la búsqueda y un error de red
  - **Listo cuando:** las pruebas buscan textos y roles, no clases CSS
- [ ] **Rendimiento**
  - **Aprende:** imágenes, tamaño del código, renderizados y Core Web Vitals
  - **Practica:** mide una página, mejora una cosa y vuelve a medir
  - **Listo cuando:** muestras el antes y el después

## Proyecto: buscador de vacantes

Demuestra interfaz, datos y casos de error en una sola aplicación.

1. Dibuja las pantallas de lista, detalle y favoritos.
2. Construye primero la versión para celular, con datos de ejemplo.
3. Agrega búsqueda y filtros que se conserven en la dirección web.
4. Conecta una API o un archivo JSON.
5. Guarda favoritos en el navegador.
6. Agrega pruebas, publica y escribe el README.

**Terminado cuando:**

- [ ] Al compartir un enlace se conservan los filtros
- [ ] Sin conexión aparece un mensaje y un botón para reintentar
- [ ] Todo se puede usar con teclado
- [ ] Una búsqueda lenta no reemplaza los resultados de una más reciente

## Repaso para entrevistas

Responde en voz alta antes de abrir cada respuesta.

<details>
<summary>¿Qué ocurre cuando cambia el estado de un componente?</summary>

React vuelve a ejecutar el componente, compara el resultado con el anterior y aplica al DOM solo los cambios necesarios. Los hijos también se renderizan, salvo que se evite.

</details>

<details>
<summary>¿Cómo funcionan las promesas y el event loop?</summary>

El código síncrono termina primero. Luego se ejecutan las microtareas, como los `then` de las promesas, y después la siguiente tarea, como un `setTimeout`.

</details>

<details>
<summary>¿Cuándo usarías grid y cuándo flexbox?</summary>

Flexbox para acomodar elementos en una dirección, como una barra. Grid para controlar filas y columnas a la vez, como una página. Se pueden combinar.

</details>

<details>
<summary>¿Cómo haces accesible un formulario?</summary>

Uso etiquetas asociadas, tipos de campo correctos, foco visible y errores en texto junto al campo. El color no puede ser la única señal. Lo pruebo con teclado y lector de pantalla.

</details>

<details>
<summary>¿Cómo investigas una página lenta?</summary>

Mido antes de cambiar. Reviso red, imágenes, tamaño del JavaScript y renderizados. Corrijo la causa mayor y comparo en un celular modesto, no solo en mi computadora.

</details>

## Errores comunes

- Empezar con React sin saber JavaScript.
- Usar un `div` como botón. Un `button` ya incluye foco y teclado.
- Mostrar solo el caso ideal. Diseña también carga, error y vacío.

## Recursos

- [Aprende desarrollo web en MDN](https://developer.mozilla.org/es/docs/Learn_web_development)
- [Aprende React](https://es.react.dev/learn)
- [Manual de TypeScript](https://www.typescriptlang.org/docs/)
- [Aprende accesibilidad en web.dev](https://web.dev/learn/accessibility)
- [Introducción a Playwright](https://playwright.dev/docs/intro)
