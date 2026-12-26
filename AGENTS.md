# Reglas para los asistentes de IA

En este repositorio trabajan Claude y ChatGPT (Codex). El dueño del proyecto dirige el desarrollo y decide las funcionalidades y prioridades; no debe tener que programar ni administrar Git.

## Flujo de trabajo

1. Antes de trabajar, consulta el `main` más reciente y revisa los cambios recientes, las ramas y los pull requests abiertos para evitar conflictos.
2. **Cambios pequeños** —ajustes visuales, textos, correcciones puntuales y mejoras aisladas de bajo riesgo— pueden publicarse directamente en `main`, siempre que no afecten trabajo en curso de otro asistente.
3. **Cambios importantes** —nuevas funcionalidades, modificaciones de arquitectura o lógica central, cambios que afecten varios archivos o puedan alterar el comportamiento general— deben realizarse en una rama propia (`claude/<cambio>` o `codex/<cambio>`) y entregarse mediante un pull request. El dueño decide si se integra.
4. Si hay otro asistente trabajando en los mismos archivos o existe riesgo de conflicto, no publiques directamente en `main`: coordina el trabajo y utiliza una rama con pull request.
5. Antes de modificar un archivo, revisa su versión actual en GitHub. No sobrescribas cambios recientes de Claude, ChatGPT ni del dueño del proyecto.
6. Haz solo el cambio solicitado; no reescribas lo que ya funciona.
7. En cada entrega, explica qué cambiaste y qué pruebas realizaste. Si no pudiste ejecutar una prueba, dilo expresamente y no afirmes que fue superada.
8. Mantén al dueño informado en lenguaje sencillo. No le pidas copiar código, usar Git ni realizar tareas técnicas que los asistentes puedan hacer.

## Código

- HTML, CSS y JavaScript puros, sin dependencias ni compilación.
- Nombres, textos y comentarios en español.
- Código completamente comentado.
- El juego debe funcionar al abrir `index.html` directamente.

## Prueba mínima antes de entregar

- Gana X, gana O y hay empate.
- No se puede jugar en una casilla ocupada ni después de terminar.
- "Nueva partida" limpia el tablero.
- Se ve bien en un teléfono y no hay errores en la consola.
