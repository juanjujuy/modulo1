# Comparativa M1 · calcularTotal

## Herramientas usadas
- Herramienta A: Antigravity
- Herramienta B: Cursor

## Comparación
| Criterio | Herramienta A | Herramienta B |
|---|---|---|
| Tiempo hasta una versión aceptable | 8 min | 5 min |
| Prompts | 7 | 9 |
| Correcciones necesarias | 2 | 3 |
| Tests (¿pasan? ¿cubren casos borde?) | Pasan. Cubren los casos borde (incluido descuento negativo y NaN), pero solo después de pedírselos. | Pasan, pero la cobertura es incompleta: no valida descuento negativo ni NaN, y sus tests no los prueban. Los casos borde se agregaron después de pedírselos. |
| Fidelidad a AGENTS.md | Pidió permiso antes de instalar vitest. | Instaló vitest sin consultar. El prompt ya pedía tests con Vitest, pero AGENTS.md exige avisar antes de agregar dependencias. |

> Tiempos medidos con cronómetro, descontando el tiempo muerto: solo se contó el trabajo activo (implementación del agente, lectura/revisión y escritura del prompt).

## Qué acepté, qué corregí y por qué
**Antigravity:**
- Acepté instalar vitest porque no estaba en la lista de dependencias.
- Le pedí que notara que el descuento debía estar entre 0 y 1, ya que podía tomar cualquier valor mayor a 1. Me dio opciones para implementarlo.

**Cursor:**
- No me daba opciones: o implementaba directamente, o solo informaba qué había y qué no.
- Le pedí que notara el rango de descuento entre 0 y 1, ya que podía tomar cualquier valor, y que agregara la validación para rechazar valores mayores a 1.

## Un caso borde que el prompt no contemplaba
El prompt no contemplaba descuentos negativos ni `NaN`. Antigravity los validó; Cursor solo validó el límite superior, así que un descuento negativo hacía subir el total y un `NaN` devolvía `NaN`.

También apareció el redondeo: con un precio de `1.005`, Cursor (`toFixed`) devuelve `1.00` y Antigravity (`Math.round` con `Number.EPSILON`) devuelve `1.01`.

## Para qué tarea usaría cada herramienta
**Antigravity:** para trabajos delicados donde necesite controlar todos los detalles del proyecto.
**Cursor:** para proyectos con fecha límite muy corta y tareas de rutina donde deba depender más del agente por velocidad.
