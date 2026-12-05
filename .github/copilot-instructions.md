# Instrucciones para GitHub Copilot - Feria Andina

## Stack tecnológico

El proyecto Feria Andina utiliza las siguientes tecnologías:

- **Frontend:** React + TypeScript + Redux Toolkit (carpeta `/web`).
- **Backend:** Node.js + Express + PostgreSQL (carpeta `/api`).

Respetar esta arquitectura y utilizar las tecnologías definidas.

## Comandos del proyecto

Los comandos disponibles son:

- Instalar dependencias: `npm install`.
- Ejecutar tests: `npm test`.
- Revisar estilo del código: `npm run lint`.

No asumir la existencia de otros comandos sin verificar previamente los archivos de configuración.

## Convenciones de desarrollo

- Utilizar TypeScript estricto.
- No utilizar `any`.
- Utilizar nombres del dominio en español, como `producto`, `pedido` y `cooperativa`.
- Seguir las convenciones de nombres y organización existentes.
- Utilizar Conventional Commits para los mensajes de confirmación:
  - `feat:` para nuevas funcionalidades.
  - `fix:` para correcciones.
  - `docs:` para documentación.
  - `test:` para pruebas.

## Restricciones

GitHub Copilot NO debe:

- Agregar dependencias nuevas sin avisar previamente.
- Leer ni modificar archivos `.env`.
- Cambiar la estructura de carpetas del proyecto.
- Modificar la arquitectura tecnológica definida.

## Comportamiento esperado

Antes de realizar modificaciones:

1. Revisar el código existente y comprender su funcionamiento.
2. Respetar las convenciones y tecnologías del proyecto.
3. Evitar cambios innecesarios.
4. Informar qué archivos se modificaron y qué cambios se realizaron.
5. Si una tarea requiere agregar dependencias o modificar la estructura del proyecto, consultar previamente al equipo.