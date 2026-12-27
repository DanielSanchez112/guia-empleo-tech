# Entrevista de AI engineer

Cada respuesta es una referencia breve, no un guion para memorizar.

## ¿Cómo sabes si un cambio de instrucciones mejoró el sistema?

Comparo ambas versiones con los mismos casos y un criterio definido antes. Reviso también los casos que empeoraron, el costo y la latencia. Como las respuestas varían, repito las pruebas importantes.

## ¿Cuándo usarías RAG y cuándo no?

Lo uso si la respuesta depende de documentos propios, extensos o cambiantes. No hace falta si el texto cabe en el contexto a un costo razonable, o si basta una consulta SQL.

## ¿Cómo reduces respuestas inventadas?

Doy fuentes relevantes, pido citas y permito responder «no lo sé». Verifico por código lo que se pueda y mido los casos sin respuesta. El riesgo baja, pero no desaparece.

## ¿Qué permisos le darías a un agente?

Los mínimos para la tarea y ligados al usuario. Empiezo con solo lectura, valido cada acción en el servidor y pido aprobación para pagar, borrar o enviar.

## ¿Cómo bajarías el costo sin perder calidad?

Primero mido dónde se gasta. Después pruebo menos contexto, caché, un modelo más económico para tareas simples y procesos por lotes. Conservo solo lo que pase las evaluaciones.
