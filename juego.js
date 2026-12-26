// Las 8 líneas ganadoras. Las casillas se numeran de 0 a 8,
// de izquierda a derecha y de arriba abajo.
const LINEAS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // Filas
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columnas
  [0, 4, 8], [2, 4, 6],            // Diagonales
];

// Elementos de la página
const elTablero = document.getElementById("tablero");
const elEstado = document.getElementById("estado");
const elReiniciar = document.getElementById("reiniciar");

// Estado de la partida
let casillas; // 9 valores: "X", "O" o "" si está vacía
let turno;    // Jugador al que le toca: "X" u "O"

// Devuelve la línea ganadora, o null si nadie ha ganado
function buscarLineaGanadora() {
  return LINEAS.find(([a, b, c]) =>
    casillas[a] && casillas[a] === casillas[b] && casillas[a] === casillas[c]
  ) || null;
}

// Coloca la ficha del jugador actual en la casilla indicada
function jugar(indice) {
  // Ignora la jugada si la casilla está ocupada o la partida terminó
  if (casillas[indice] || buscarLineaGanadora()) return;

  casillas[indice] = turno;
  turno = turno === "X" ? "O" : "X"; // Cambia de turno
  dibujar();
}

// Actualiza la pantalla según el estado de la partida
function dibujar() {
  const linea = buscarLineaGanadora();
  const empate = !linea && casillas.every(Boolean);

  [...elTablero.children].forEach((boton, i) => {
    const ficha = casillas[i];
    boton.textContent = ficha;
    boton.className = `casilla ${ficha.toLowerCase()}`;
    boton.classList.toggle("ganadora", Boolean(linea && linea.includes(i)));
    boton.disabled = Boolean(ficha || linea);
    boton.setAttribute("aria-label", `Casilla ${i + 1}: ${ficha || "vacía"}`);
  });

  if (linea) elEstado.textContent = `¡Gana ${casillas[linea[0]]}!`;
  else if (empate) elEstado.textContent = "Empate";
  else elEstado.textContent = `Turno de ${turno}`;
}

// Deja el tablero vacío; siempre empieza X
function reiniciar() {
  casillas = Array(9).fill("");
  turno = "X";
  dibujar();
}

// Crea los 9 botones una sola vez
for (let i = 0; i < 9; i++) {
  const boton = document.createElement("button");
  boton.type = "button";
  boton.addEventListener("click", () => jugar(i));
  elTablero.append(boton);
}

elReiniciar.addEventListener("click", reiniciar);
reiniciar(); // Empieza la primera partida
