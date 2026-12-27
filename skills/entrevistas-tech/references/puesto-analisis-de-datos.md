# Entrevista de Análisis de datos

Cada respuesta es una referencia breve, no un guion para memorizar.

## ¿Qué diferencia hay entre `WHERE` y `HAVING`?

`WHERE` filtra filas antes de agrupar. `HAVING` filtra grupos después, por ejemplo clientes con más de cinco compras.

## ¿Cuándo es mejor la mediana que la media?

Cuando hay valores extremos o datos muy desiguales, como sueldos. La mediana representa mejor el caso central, aunque conviene mostrar también la distribución.

## Una métrica bajó 20%: ¿qué revisas primero?

Confirmo que el dato esté completo y que la definición no haya cambiado. Luego comparo con periodos equivalentes y separo por canal, región o producto. Al final relaciono la caída con cambios concretos.

## ¿Cómo tratas datos faltantes o duplicados?

Primero averiguo por qué ocurren. Según la causa, corrijo, excluyo o marco los datos y mido cuánto cambia el resultado. Siempre documento la decisión.

## ¿Por qué correlación no significa causa?

Dos cosas pueden moverse juntas por casualidad, por un tercer factor o en sentido inverso. Un experimento bien diseñado ofrece mejor evidencia de causa.
