# Entrevista de Backend

Cada respuesta es una referencia breve, no un guion para memorizar.

## ¿Cuándo ayuda un índice y cuándo estorba?

Ayuda a encontrar pocas filas entre muchas. Estorba si casi no se usa, porque ocupa espacio y hace más lentas las escrituras. En tablas pequeñas o consultas que leen casi todo, la base puede ignorarlo.

## ¿Qué diferencia hay entre autenticación y autorización?

La autenticación comprueba quién eres; la autorización, qué puedes hacer. Un 401 indica que falta una identidad válida y un 403 que no tienes permiso.

## ¿Qué haces si un webhook llega dos veces?

Verifico la firma, guardo el identificador del evento con una restricción única y proceso solo si es nuevo. Respondo rápido y dejo el trabajo pesado en una cola.

## ¿Cómo encuentras la causa de una API lenta?

Mido primero: qué endpoint, desde cuándo y en qué percentil. Luego separo el tiempo de base de datos, servicios externos y código. Cambio una cosa y vuelvo a medir.

## ¿Cuándo usarías SQL y cuándo NoSQL?

SQL por defecto si hay relaciones, transacciones o consultas variadas. NoSQL si el acceso es conocido y simple, o si el volumen o la forma de los datos lo justifican. La respuesta depende de las consultas, no de la moda.
