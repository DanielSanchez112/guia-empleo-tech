# Análisis de datos

Convierte datos en respuestas que ayudan a tomar decisiones.

**Antes de empezar:** no necesitas programar. Empieza con hojas de cálculo y SQL; Python viene después.

## Bases

Sigue el orden: cada tema prepara el siguiente.

- [ ] **1. Hojas de cálculo**
  - **Aprende:** fórmulas, búsquedas, filtros, tablas dinámicas y limpieza
  - **Practica:** ordena una lista de ventas con fechas, duplicados y nombres distintos
  - **Listo cuando:** conservas los datos originales y otra persona puede repetir tu limpieza
- [ ] **2. SQL esencial**
  - **Aprende:** `SELECT`, `WHERE`, `GROUP BY`, `HAVING`, joins y valores nulos
  - **Practica:** responde 15 preguntas sobre ventas, clientes y productos
  - **Listo cuando:** detectas si un join multiplicó filas y cambió una suma
- [ ] **3. SQL intermedio**
  - **Aprende:** CTE, fechas y funciones de ventana
  - **Practica:** calcula crecimiento mensual y los tres productos principales por categoría
  - **Listo cuando:** divides una consulta larga en pasos que otra persona entiende
- [ ] **4. Estadística básica**
  - **Aprende:** media, mediana, percentiles, variación, muestras y sesgos
  - **Practica:** compara ingresos con y sin valores extremos
  - **Listo cuando:** explicas qué conclusión no permiten los datos
- [ ] **5. Gráficas**
  - **Aprende:** barras para comparar, líneas para el tiempo, dispersión para relaciones
  - **Practica:** mejora una gráfica confusa
  - **Listo cuando:** alguien dice la conclusión correcta en pocos segundos
- [ ] **6. Tableros** (Power BI, Tableau o Looker)
  - **Aprende:** modelo de datos, métricas, filtros y actualización
  - **Practica:** un tablero de una página para una decisión concreta
  - **Listo cuando:** cada gráfica ayuda a esa decisión y los totales coinciden con SQL

## Para destacar

- [ ] **Python con pandas**
  - **Aprende:** cargar, limpiar, unir, agrupar y graficar
  - **Practica:** repite en un notebook tu análisis de ventas
  - **Listo cuando:** se ejecuta completo, de arriba a abajo, sin pasos manuales
- [ ] **Métricas de negocio**
  - **Aprende:** conversión, retención, ingreso por cliente y sus definiciones
  - **Practica:** define «cliente activo» y compara dos definiciones
  - **Listo cuando:** documentas fórmula, periodo y exclusiones
- [ ] **Experimentos**
  - **Aprende:** hipótesis, grupos, tamaño de muestra e incertidumbre
  - **Practica:** diseña una prueba A/B antes de ver datos
  - **Listo cuando:** decides de antemano qué medir y cuándo terminar
- [ ] **Comunicación**
  - **Aprende:** conclusión, evidencia, límites y recomendación
  - **Practica:** presenta un hallazgo en tres minutos
  - **Listo cuando:** una persona no técnica lo puede repetir

## Proyecto: una pregunta de tu ciudad

Demuestra todo el proceso, desde datos imperfectos hasta una recomendación.

1. Elige una pregunta útil, por ejemplo: «¿en qué horarios hay más accidentes viales?».
2. Busca datos públicos y anota fuente, fecha y licencia.
3. Revisa duplicados, vacíos y cambios en la forma de registrar.
4. Analiza con SQL y guarda las consultas.
5. Crea un tablero con tres o cuatro gráficas.
6. Escribe una página con hallazgo, límites y recomendación.

**Terminado cuando:**

- [ ] Otra persona obtiene los mismos números
- [ ] Cada métrica tiene una definición
- [ ] Explicas al menos dos límites de los datos
- [ ] No aparecen datos que identifiquen a personas

## Repaso para entrevistas

Responde en voz alta antes de abrir cada respuesta.

<details>
<summary>¿Qué diferencia hay entre <code>WHERE</code> y <code>HAVING</code>?</summary>

`WHERE` filtra filas antes de agrupar. `HAVING` filtra grupos después, por ejemplo clientes con más de cinco compras.

</details>

<details>
<summary>¿Cuándo es mejor la mediana que la media?</summary>

Cuando hay valores extremos o datos muy desiguales, como sueldos. La mediana representa mejor el caso central, aunque conviene mostrar también la distribución.

</details>

<details>
<summary>Una métrica bajó 20%: ¿qué revisas primero?</summary>

Confirmo que el dato esté completo y que la definición no haya cambiado. Luego comparo con periodos equivalentes y separo por canal, región o producto. Al final relaciono la caída con cambios concretos.

</details>

<details>
<summary>¿Cómo tratas datos faltantes o duplicados?</summary>

Primero averiguo por qué ocurren. Según la causa, corrijo, excluyo o marco los datos y mido cuánto cambia el resultado. Siempre documento la decisión.

</details>

<details>
<summary>¿Por qué correlación no significa causa?</summary>

Dos cosas pueden moverse juntas por casualidad, por un tercer factor o en sentido inverso. Un experimento bien diseñado ofrece mejor evidencia de causa.

</details>

## Errores comunes

- Hacer un tablero sin saber qué decisión apoya.
- Mostrar solo porcentajes. Incluye también el número de casos.
- Usar datos de tu empresa en el portafolio. Usa datos públicos o ficticios.

## Recursos

- [Tutorial de PostgreSQL](https://www.postgresql.org/docs/current/tutorial.html)
- [Funciones de ventana en PostgreSQL](https://www.postgresql.org/docs/current/tutorial-window.html)
- [Primeros pasos con pandas](https://pandas.pydata.org/docs/getting_started/index.html)
- [Aprende Power BI](https://learn.microsoft.com/es-es/training/powerplatform/power-bi)
- [Cursos prácticos de Kaggle](https://www.kaggle.com/learn)
