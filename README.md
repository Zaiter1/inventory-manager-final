
# Inventory Manager v1.0.0

Sistema web de gestión de inventario desarrollado como proyecto final de Programación III, aplicando la metodología Scrum, Git Flow y pruebas funcionales automatizadas con Selenium WebDriver.

## Información académica

- **Estudiante:** Miguel Ángel Zaiter Balbuena
- **Matrícula:** 2025-0928
- **Institución:** Instituto Tecnológico de las Américas (ITLA)
- **Asignatura:** Programación III
- **Actividad:** Proyecto final
- **Versión:** 1.0.0
- **Período:** 3er cuatrimestre de 2026

## Descripción del proyecto

Inventory Manager es una aplicación web que permite administrar productos mediante operaciones CRUD, incorporando autenticación de usuarios, protección de rutas, validación de datos, búsqueda dinámica, estadísticas del inventario e identificación de productos con stock bajo.

El proyecto integra prácticas de gestión ágil de proyectos, control de versiones y aseguramiento de la calidad del software.

Las pruebas automatizadas fueron desarrolladas mediante código utilizando Selenium WebDriver, sin utilizar la extensión Selenium IDE.

## Funcionalidades

- Inicio y cierre de sesión.
- Protección de rutas mediante sesiones.
- Registro de productos.
- Consulta de productos.
- Actualización de productos.
- Eliminación de productos.
- Validación de datos en frontend y backend.
- Búsqueda dinámica de productos.
- Contador de productos registrados.
- Cálculo del valor total del inventario.
- Identificación de productos con stock bajo.
- Persistencia de datos mediante archivos JSON.

## Tecnologías utilizadas

### Aplicación

- Node.js
- Express.js
- Express Session
- HTML5
- CSS3
- JavaScript
- JSON para almacenamiento de datos

### Automatización de pruebas

- Selenium WebDriver
- Mocha
- Chai
- Mochawesome
- Google Chrome

### Gestión del proyecto

- Scrum
- Jira
- Git
- GitHub
- Git Flow
- Visual Studio Code

## Requisitos previos

- Node.js (entorno probado con la versión 24.21.0).
- npm.
- Google Chrome instalado.
- Git, si se desea clonar el repositorio.
- Conexión a Internet para instalar las dependencias y obtener el controlador del navegador cuando sea necesario.

## Instalación

Clonar el repositorio:

```bash
git clone https://github.com/Zaiter1/inventory-manager-final.git
```

Acceder a la carpeta del proyecto:

```bash
cd inventory-manager-final
```

Instalar las dependencias:

```bash
npm ci
```

## Ejecutar la aplicación

```bash
npm start
```

Abrir en el navegador:

http://localhost:3000

### Credenciales de demostración

| Campo | Valor |
|---|---|
| Usuario | admin |
| Contraseña | Admin123 |

Estas credenciales son exclusivamente para fines académicos y de demostración. La aplicación no está diseñada para un entorno de producción.

## Gestión del proyecto mediante Scrum

El proyecto fue organizado mediante la metodología Scrum, utilizando Jira para gestionar el Product Backlog, las épicas, las historias de usuario, las subtareas, los sprints y la publicación de la versión final.

### Resultados de Scrum

| Indicador | Resultado |
|---|---:|
| Épicas | 3 |
| Historias de usuario completadas | 11/11 |
| Subtareas completadas | 22/22 |
| Sprints completados | 2/2 |
| Story Points completados | 29/29 |
| Cumplimiento del trabajo estimado | 100 % |

### Sprints

| Sprint | Alcance | Story Points | Estado |
|---|---|---:|---|
| Sprint 1 | Autenticación, seguridad y operaciones CRUD | 19 | Completado |
| Sprint 2 | Validaciones, búsqueda, estadísticas y stock bajo | 10 | Completado |
| Total | | 29 | Completado |

### Épicas

| Código | Épica |
|---|---|
| IMF-1 | Autenticación y seguridad |
| IMF-2 | Gestión de inventario |
| IMF-3 | Monitoreo de inventario |

## Historias de usuario en Jira

Las historias de usuario incluyen sus descripciones, criterios de aceptación, subtareas y evidencias de las pruebas realizadas.

| Historia | Descripción | Jira |
|---|---|---|
| HU-01 | Iniciar sesión | [IMF-4](https://itla-team-vslz5lyp.atlassian.net/browse/IMF-4) |
| HU-02 | Cerrar sesión | [IMF-5](https://itla-team-vslz5lyp.atlassian.net/browse/IMF-5) |
| HU-03 | Restringir accesos no autorizados | [IMF-6](https://itla-team-vslz5lyp.atlassian.net/browse/IMF-6) |
| HU-04 | Registrar productos | [IMF-7](https://itla-team-vslz5lyp.atlassian.net/browse/IMF-7) |
| HU-05 | Consultar productos | [IMF-8](https://itla-team-vslz5lyp.atlassian.net/browse/IMF-8) |
| HU-06 | Actualizar productos | [IMF-9](https://itla-team-vslz5lyp.atlassian.net/browse/IMF-9) |
| HU-07 | Eliminar productos | [IMF-10](https://itla-team-vslz5lyp.atlassian.net/browse/IMF-10) |
| HU-08 | Validar datos de productos | [IMF-11](https://itla-team-vslz5lyp.atlassian.net/browse/IMF-11) |
| HU-09 | Buscar productos | [IMF-12](https://itla-team-vslz5lyp.atlassian.net/browse/IMF-12) |
| HU-10 | Consultar estadísticas del inventario | [IMF-13](https://itla-team-vslz5lyp.atlassian.net/browse/IMF-13) |
| HU-11 | Identificar productos con stock bajo | [IMF-14](https://itla-team-vslz5lyp.atlassian.net/browse/IMF-14) |

[Consultar todas las actividades del proyecto en Jira](https://itla-team-vslz5lyp.atlassian.net/issues/?jql=project%20%3D%20IMF)

El acceso a Jira requiere iniciar sesión con una cuenta autorizada. Se enviaron invitaciones a los evaluadores correspondientes.

## Metodología Git Flow

El proyecto utiliza las siguientes ramas principales:

- `main`: versión estable del proyecto.
- `developer`: integración de funcionalidades.
- `qa`: validación y pruebas de calidad.
- `feature/*`: revisión, desarrollo y pruebas de las historias de usuario.

Cada historia de usuario fue trabajada mediante una rama independiente e integrada a developer utilizando Pull Requests.

El flujo de integración utilizado fue:

```text
feature → developer → qa → main
```

### Ramas de trabajo

| Rama | Historia |
|---|---|
| feature/IMF-4-autenticacion | HU-01 |
| feature/IMF-5-cierre-sesion | HU-02 |
| feature/IMF-6-proteccion-rutas | HU-03 |
| feature/IMF-7-registro-productos | HU-04 |
| feature/IMF-8-consulta-productos | HU-05 |
| feature/IMF-9-actualizacion-productos | HU-06 |
| feature/IMF-10-eliminacion-productos | HU-07 |
| feature/IMF-11-validacion-productos | HU-08 |
| feature/IMF-12-busqueda-productos | HU-09 |
| feature/IMF-13-estadisticas-inventario | HU-10 |
| feature/IMF-14-stock-bajo | HU-11 |

[Consultar Pull Requests](https://github.com/Zaiter1/inventory-manager-final/pulls?q=is%3Apr+is%3Aclosed)

## Aseguramiento de la calidad (QA)

Se realizaron pruebas funcionales manuales, pruebas automatizadas individuales y una ejecución completa de regresión en la rama QA antes de integrar la versión estable a main.

Las pruebas verifican:

- Criterios de aceptación.
- Criterios de rechazo.
- Validaciones de datos.
- Valores límite.
- Autenticación y protección de rutas.
- Persistencia de datos.
- Operaciones CRUD.
- Búsqueda y estadísticas.
- Identificación de stock bajo.

## Ejecutar las pruebas automatizadas

Para ejecutar todas las pruebas:

```bash
npm test
```

Este comando realiza automáticamente las siguientes acciones:

1. Inicia el servidor de pruebas.
2. Prepara los datos temporales necesarios para cada escenario.
3. Abre Google Chrome mediante Selenium WebDriver.
4. Ejecuta las acciones correspondientes al caso de prueba.
5. Verifica los resultados mediante Chai.
6. Genera evidencias mediante capturas de pantalla.
7. Cierra el navegador y detiene el servidor de pruebas.
8. Genera los reportes HTML y JSON mediante Mochawesome.

No es necesario iniciar manualmente la aplicación antes de ejecutar las pruebas.

Los datos utilizados durante las pruebas son independientes del archivo original productos.json.

## Resultados de las pruebas de regresión

| Suite de pruebas | Ejecutadas | Exitosas | Fallidas |
|---|---:|---:|---:|
| Autenticación y seguridad | 7 | 7 | 0 |
| Registro de productos | 9 | 9 | 0 |
| Consulta y monitoreo de productos | 9 | 9 | 0 |
| Actualización de productos | 11 | 11 | 0 |
| Eliminación de productos | 6 | 6 | 0 |
| Validaciones adicionales | 9 | 9 | 0 |
| **Total** | **51** | **51** | **0** |

- **Porcentaje de éxito:** 100 %.
- **Pruebas fallidas:** 0.
- **Tiempo de ejecución:** aproximadamente 3 minutos.
- **Fecha de ejecución:** 7 de diciembre de 2026.

Los resultados corresponden a la ejecución completa de regresión realizada antes de la publicación de la versión v1.0.0.

## Reportes de ejecución

### Reporte final de regresión

- [Reporte HTML](reports/Reporte-Regresion-Final.html)
- [Reporte JSON](reports/Reporte-Regresion-Final.json)

### Reportes individuales

| Historia | Reporte HTML | Reporte JSON |
|---|---|---|
| HU-01 | [HTML](reports/Reporte-HU01.html) | [JSON](reports/Reporte-HU01.json) |
| HU-02 | [HTML](reports/Reporte-HU02.html) | [JSON](reports/Reporte-HU02.json) |
| HU-03 | [HTML](reports/Reporte-HU03.html) | [JSON](reports/Reporte-HU03.json) |
| HU-04 | [HTML](reports/Reporte-HU04.html) | [JSON](reports/Reporte-HU04.json) |
| HU-05 | [HTML](reports/Reporte-HU05.html) | [JSON](reports/Reporte-HU05.json) |
| HU-06 | [HTML](reports/Reporte-HU06.html) | [JSON](reports/Reporte-HU06.json) |
| HU-07 | [HTML](reports/Reporte-HU07.html) | [JSON](reports/Reporte-HU07.json) |
| HU-08 | [HTML](reports/Reporte-HU08.html) | [JSON](reports/Reporte-HU08.json) |
| HU-09 | [HTML](reports/Reporte-HU09.html) | [JSON](reports/Reporte-HU09.json) |
| HU-10 | [HTML](reports/Reporte-HU10.html) | [JSON](reports/Reporte-HU10.json) |
| HU-11 | [HTML](reports/Reporte-HU11.html) | [JSON](reports/Reporte-HU11.json) |

Para visualizar correctamente el reporte HTML, descargar o clonar el repositorio completo y abrir localmente:

`reports/Reporte-Regresion-Final.html`

Es necesario conservar las carpetas `reports/assets` y `screenshots` para visualizar correctamente los recursos y las evidencias del reporte.

Los reportes individuales pueden incluir escenarios compartidos entre historias de usuario. El reporte final de regresión contiene las 51 pruebas automatizadas.

## Evidencias de las pruebas

Las capturas de pantalla se encuentran en la carpeta:

[screenshots](screenshots/)

### Ejemplo de aceptación

Registro de un producto con datos válidos:

![Registro exitoso](screenshots/HU02_CP04_PASS.png)

### Ejemplo de rechazo

Rechazo de un producto con nombre compuesto por espacios:

![Validación de producto](screenshots/HU02_CP04B_PASS.png)

### Validaciones adicionales

Rechazo de una solicitud de registro sin cuerpo:

![Validación del backend](screenshots/HU08_CP16_PASS.png)

## Estructura del proyecto

```text
inventory-manager-final/
├── public/
│   ├── index.html
│   ├── login.html
│   ├── login.js
│   ├── script.js
│   └── style.css
├── tests/
│   ├── helpers/
│   │   ├── actions.js
│   │   ├── browser.js
│   │   └── server.js
│   ├── login.test.js
│   ├── registrar.test.js
│   ├── consultar.test.js
│   ├── actualizar.test.js
│   ├── eliminar.test.js
│   └── validaciones.test.js
├── reports/
│   ├── assets/
│   ├── Reporte-Regresion-Final.html
│   ├── Reporte-Regresion-Final.json
│   └── Reportes individuales
├── screenshots/
├── index.js
├── productos.json
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Publicación de la versión

La versión v1.0.0 corresponde a la primera versión estable del proyecto final, publicada después de completar los sprints y superar las pruebas de regresión.

[Consultar publicación v1.0.0 en GitHub](https://github.com/Zaiter1/inventory-manager-final/releases/tag/v1.0.0)

## Enlaces del proyecto

- [Repositorio de GitHub](https://github.com/Zaiter1/inventory-manager-final)
- [Proyecto en Jira](https://itla-team-vslz5lyp.atlassian.net/issues/?jql=project%20%3D%20IMF)
- [Pull Requests](https://github.com/Zaiter1/inventory-manager-final/pulls?q=is%3Apr+is%3Aclosed)
- [Release v1.0.0](https://github.com/Zaiter1/inventory-manager-final/releases/tag/v1.0.0)

## Video demostrativo

Pendiente de publicación.

## Autor

**Miguel Ángel Zaiter Balbuena**

Matrícula: 2025-0928

Proyecto académico desarrollado para la asignatura Programación III del Instituto Tecnológico de las Américas (ITLA).
