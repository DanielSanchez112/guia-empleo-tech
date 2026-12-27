# DevOps y nube

Automatiza cómo se despliega el software y cuida que siga funcionando.

**Antes de empezar:** ayuda saber programar un poco o haber administrado equipos. Activa alertas de gasto antes de usar cualquier nube.

## Bases

Sigue el orden: cada tema prepara el siguiente.

- [ ] **1. Linux y terminal**
  - **Aprende:** archivos, permisos, procesos, servicios, registros y SSH
  - **Practica:** instala un servidor web en una máquina virtual
  - **Listo cuando:** encuentras por qué un servicio no inicia leyendo sus registros
- [ ] **2. Redes**
  - **Aprende:** IP, DNS, puertos, HTTP, TLS y firewalls
  - **Practica:** sigue una petición con `dig` y `curl -v`
  - **Listo cuando:** distingues un fallo de DNS, conexión, certificado o aplicación
- [ ] **3. Git y scripts**
  - **Aprende:** ramas, Bash o Python, códigos de salida y errores
  - **Practica:** un script que respalde una carpeta y compruebe la copia
  - **Listo cuando:** avisa si algo falla y puede ejecutarse dos veces sin daño
- [ ] **4. Docker**
  - **Aprende:** imágenes, capas, volúmenes, redes y variables
  - **Practica:** ejecuta una aplicación con su base de datos
  - **Listo cuando:** la imagen no contiene secretos ni se ejecuta como root
- [ ] **5. CI/CD**
  - **Aprende:** pruebas, artefactos, secretos, entornos y aprobaciones
  - **Practica:** construye y prueba una imagen en cada cambio
  - **Listo cuando:** una prueba fallida impide el despliegue
- [ ] **6. Un proveedor de nube**
  - **Aprende:** permisos mínimos, redes, cómputo, almacenamiento y costos
  - **Practica:** despliega una aplicación pequeña y luego elimina sus recursos
  - **Listo cuando:** explicas quién puede acceder a cada recurso y cuánto cuesta

## Para destacar

- [ ] **Terraform**
  - **Aprende:** plan, estado remoto, bloqueo, variables y módulos
  - **Practica:** recrea tu despliegue como código
  - **Listo cuando:** revisas el plan antes de aplicar y lo reconstruyes desde cero
- [ ] **Kubernetes**
  - **Aprende:** pods, deployments, services, sondas y límites
  - **Practica:** usa un clúster local y provoca una falla
  - **Listo cuando:** diagnosticas un pod que se reinicia sin parar
- [ ] **Observabilidad**
  - **Aprende:** métricas, registros, trazas, SLO y alertas útiles
  - **Practica:** mide errores, latencia y tráfico
  - **Listo cuando:** cada alerta indica una acción posible
- [ ] **Recuperación**
  - **Aprende:** copias, restauración, reversión e informes de incidentes
  - **Practica:** borra tu base de prueba y recupérala
  - **Listo cuando:** sabes cuánto tardaste y cuántos datos perdiste

## Proyecto: despliegue recuperable

Demuestra que puedes publicar, detectar una falla y recuperarte.

1. Elige una aplicación pequeña con base de datos.
2. Empaquétala con Docker y agrega una ruta de salud.
3. Crea la infraestructura con Terraform y un presupuesto con alertas.
4. Automatiza pruebas y despliegue con GitHub Actions.
5. Agrega un tablero y una alerta.
6. Provoca una falla, vuelve a la versión anterior y escribe el informe.
7. Elimina los recursos para no generar gastos.

**Terminado cuando:**

- [ ] La infraestructura se crea desde cero sin pasos ocultos
- [ ] No hay secretos en Git
- [ ] Una versión defectuosa se detecta y se revierte
- [ ] Restauraste una copia de seguridad

## Repaso para entrevistas

Responde en voz alta antes de abrir cada respuesta.

<details>
<summary>¿Qué ocurre desde que escribes una dirección web hasta que carga?</summary>

El navegador obtiene la IP por DNS, abre una conexión, negocia TLS y envía la petición HTTP. Puede pasar por una CDN o un balanceador antes del servidor. Luego procesa la respuesta y pide los recursos restantes.

</details>

<details>
<summary>¿Cómo publicas una versión sin interrumpir el servicio?</summary>

Con despliegue gradual, blue/green o canary, más comprobaciones de salud. Los cambios de base de datos deben funcionar con la versión anterior y la nueva. También preparo la reversión.

</details>

<details>
<summary>¿Dónde guardas los secretos?</summary>

En un gestor de secretos, con acceso mínimo, rotación y auditoría. Para la nube prefiero identidades temporales. Si uno llega a Git, lo revoco; borrarlo del archivo no basta.

</details>

<details>
<summary>¿Cómo investigas un servidor sin memoria?</summary>

Confirmo el impacto, veo qué proceso consume memoria y busco eventos OOM en los registros. Recupero el servicio y comparo con cambios recientes para saber si hay una fuga, más carga o un límite bajo.

</details>

<details>
<summary>¿Qué incluyes en el informe de un incidente?</summary>

Impacto, cronología, causas, qué funcionó, qué falló y acciones con responsable y fecha. Se enfoca en mejorar el sistema, no en culpar a una persona.

</details>

## Errores comunes

- Empezar por Kubernetes. Domina antes Linux, redes y Docker.
- Usar permisos de administrador para todo.
- Tener copias de seguridad que nunca se han restaurado.

## Recursos

- [Empezar con Docker](https://docs.docker.com/get-started/)
- [Documentación de GitHub Actions](https://docs.github.com/es/actions)
- [Tutoriales de Terraform](https://developer.hashicorp.com/terraform/tutorials)
- [Conceptos básicos de Kubernetes](https://kubernetes.io/es/docs/tutorials/kubernetes-basics/)
- [Libros de SRE de Google](https://sre.google/books/)
