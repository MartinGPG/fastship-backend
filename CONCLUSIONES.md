# Conclusiones del Proyecto - FastShip API


## 1. Desafíos enfrentados al implementar la API en Express con MongoDB

**Resolución de Infraestructura de Red (DNS):** Uno de los mayores retos técnicos fue solventar los problemas de resolución de nombres DNS locales al intentar establecer una conexión segura con el clúster de MongoDB Atlas (fallo con el protocolo extendido `srv`). Esto se solucionó reconfigurando el comportamiento del backend mediante la incorporación de un resolvedor de DNS nativo en el core de Node.js, garantizando la estabilidad de las peticiones en redes restrictivas.
**Control y Filtrado de Despliegue:** Durante la integración continua con GitHub, representó un desafío crítico el asegurar que los archivos de configuración local no se filtraran públicamente. Se identificó la necesidad de parametrizar el entorno desde el primer commit para evitar la exposición de credenciales del clúster en la nube.

---

## 2. Buenas Prácticas para desarrollar un Backend Escalable y Seguro

**Aislamiento Absoluto de Credenciales:** Para mitigar vulnerabilidades y accesos no autorizados a las bases de datos, es mandatorio desacoplar las variables de entorno del código fuente. La implementación estricta de un archivo `.gitignore` para bloquear el archivo `.env` constituye la primera línea de defensa en entornos de producción.
**Arquitectura de Capas (MVC):** El uso del patrón Modelo-Vista-Controlador permitió aislar por completo las reglas de negocio (controladores) de los puntos de acceso expuestos (rutas) y de los esquemas de datos (modelos). Esto asegura que el backend de FastShip pueda recibir nuevos módulos de logística de forma ágil y ordenada