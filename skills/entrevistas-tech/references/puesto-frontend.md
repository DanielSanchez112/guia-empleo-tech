# Entrevista de Frontend

Cada respuesta es una referencia breve, no un guion para memorizar.

## ¿Qué ocurre cuando cambia el estado de un componente?

React vuelve a ejecutar el componente, compara el resultado con el anterior y aplica al DOM solo los cambios necesarios. Los hijos también se renderizan, salvo que se evite.

## ¿Cómo funcionan las promesas y el event loop?

El código síncrono termina primero. Luego se ejecutan las microtareas, como los `then` de las promesas, y después la siguiente tarea, como un `setTimeout`.

## ¿Cuándo usarías grid y cuándo flexbox?

Flexbox para acomodar elementos en una dirección, como una barra. Grid para controlar filas y columnas a la vez, como una página. Se pueden combinar.

## ¿Cómo haces accesible un formulario?

Uso etiquetas asociadas, tipos de campo correctos, foco visible y errores en texto junto al campo. El color no puede ser la única señal. Lo pruebo con teclado y lector de pantalla.

## ¿Cómo investigas una página lenta?

Mido antes de cambiar. Reviso red, imágenes, tamaño del JavaScript y renderizados. Corrijo la causa mayor y comparo en un celular modesto, no solo en mi computadora.
