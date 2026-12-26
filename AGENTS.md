# Reglas para los asistentes de IA

En este repositorio trabajan Claude y ChatGPT (Codex).

## Flujo de trabajo

1. Parte siempre del `main` más reciente.
2. Trabaja en una rama propia: `claude/<cambio>` o `codex/<cambio>`.
3. No subas directamente a `main`: abre un pull request.
4. El dueño del repositorio revisa y decide qué se integra.
5. Haz solo el cambio pedido; no reescribas lo que ya funciona.
6. En el pull request, explica qué cambiaste y cómo lo probaste.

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
