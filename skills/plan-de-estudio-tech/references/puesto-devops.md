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
