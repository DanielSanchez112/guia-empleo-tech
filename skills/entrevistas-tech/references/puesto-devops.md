# Entrevista de DevOps y nube

Cada respuesta es una referencia breve, no un guion para memorizar.

## ¿Qué ocurre desde que escribes una dirección web hasta que carga?

El navegador obtiene la IP por DNS, abre una conexión, negocia TLS y envía la petición HTTP. Puede pasar por una CDN o un balanceador antes del servidor. Luego procesa la respuesta y pide los recursos restantes.

## ¿Cómo publicas una versión sin interrumpir el servicio?

Con despliegue gradual, blue/green o canary, más comprobaciones de salud. Los cambios de base de datos deben funcionar con la versión anterior y la nueva. También preparo la reversión.

## ¿Dónde guardas los secretos?

En un gestor de secretos, con acceso mínimo, rotación y auditoría. Para la nube prefiero identidades temporales. Si uno llega a Git, lo revoco; borrarlo del archivo no basta.

## ¿Cómo investigas un servidor sin memoria?

Confirmo el impacto, veo qué proceso consume memoria y busco eventos OOM en los registros. Recupero el servicio y comparo con cambios recientes para saber si hay una fuga, más carga o un límite bajo.

## ¿Qué incluyes en el informe de un incidente?

Impacto, cronología, causas, qué funcionó, qué falló y acciones con responsable y fecha. Se enfoca en mejorar el sistema, no en culpar a una persona.
