# AGENTS.md

## Objetivo

Este proyecto es una aplicación web desarrollada con **Vite**, **TypeScript** y **ArcGIS Maps SDK for JavaScript**.

El objetivo es mantener un código limpio, modular y tipado, siguiendo las convenciones del proyecto y minimizando cambios innecesarios.

## Setup

* Ejecutar `npm install`
* Iniciar el servidor de desarrollo con `npm run dev`
* Generar la versión de producción con `npm run build`
* Previsualizar la versión compilada con `npm run preview`

## Desarrollo

* Utilizar el servidor de desarrollo de Vite durante la implementación.
* Mantener la compatibilidad con el sistema de módulos ES (ESM).
* Aprovechar la recarga en caliente (HMR) proporcionada por Vite.
* No modificar la configuración de Vite salvo que la tarea lo requiera explícitamente.

## Estilo

* Usar TypeScript.
* Evitar el uso de `any` siempre que sea posible.
* Añadir tipos explícitos cuando mejoren la legibilidad.
* Preferir funciones pequeñas con una única responsabilidad.
* No usar variables globales.
* Utilizar `const` por defecto y `let` únicamente cuando sea necesario.
* Mantener nombres descriptivos para variables, funciones y clases.
* Evitar código duplicado; reutilizar funciones y componentes existentes.

## Organización del código

* Mantener la estructura actual del proyecto.
* No mover archivos ni renombrar directorios salvo que sea necesario para la tarea.
* Mantener separada la lógica de negocio de la lógica de presentación.
* Extraer utilidades comunes cuando una funcionalidad se reutilice en varios lugares.

## ArcGIS Maps SDK

* Utilizar las APIs oficiales de ArcGIS Maps SDK for JavaScript.
* Importar únicamente los módulos necesarios.
* Liberar recursos (handles, watchers, eventos, etc.) cuando dejen de utilizarse.
* Evitar crear múltiples instancias de `MapView` o `SceneView` si no es necesario.
* Mantener la configuración del mapa desacoplada de la lógica de la interfaz siempre que sea posible.

## Testing

* Ejecutar `npm run test`.
* No considerar terminada una tarea si existen tests fallidos.
* Si se modifica código con cobertura de pruebas, actualizar o añadir los tests correspondientes.

## Calidad

Antes de dar una tarea por finalizada:

* Verificar que el proyecto compila correctamente (`npm run build`).
* Corregir errores de TypeScript.
* Evitar introducir advertencias nuevas.
* Eliminar código muerto o comentarios temporales.

## Restricciones

* No actualizar dependencias salvo que se solicite.
* No modificar la configuración de Vite, TypeScript o ESLint salvo que la tarea lo requiera.
* No introducir nuevas dependencias si existe una solución razonable con las ya disponibles.
* No realizar refactorizaciones amplias cuando la tarea requiera un cambio localizado.

## Verificación

Antes de finalizar una tarea:

* Ejecutar `npm run build`.
* No considerar la tarea terminada si la compilación falla.
* Si existen tests, ejecutar `npm run test`.