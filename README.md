# TraceBack: El Árbol de la Verdad 🌳🔍

**Videojuego web educativo sobre el ciberacoso.** Juegas como detective de crímenes digitales en NetCity: analizas los mensajes que recibe Valeria, una estudiante víctima de ciberacoso, los clasificas según el **Código Penal colombiano** y construyes un **árbol AVL** de evidencias para llegar al agresor principal.

▶ **Jugar:** https://cyber-detective-2-0.vercel.app
💻 Recomendado en computador (pantalla de 1024 px de ancho o más).

---

## Cómo se juega

1. **Evidencias pendientes:** a lo largo del día llegan comentarios dirigidos a Valeria (chats, posts y tweets).
2. **Clasificación de delito:** para cada evidencia eliges el delito que corresponde o **None** si el comentario es positivo o neutro.
3. **Árbol de la Verdad:** cada clasificación correcta se inserta como nodo en un árbol AVL, ordenado por la edad del sospechoso, que se rebalancea solo con rotaciones.
4. **Economía y amonestaciones:** ganas dinero por cada acierto y pagas $50 de gastos diarios. Con 5 errores quedas fuera del caso.
5. **Tablero táctico (desde el día 2):** revisas perfiles de sospechosos, decides veredictos y enfrentas intentos de soborno.
6. Al final se genera un **reporte de sanciones** y una evaluación de tu sentido de la justicia.

### Delitos que se clasifican

| Delito | Referencia |
|---|---|
| Injuria | Art. 220 C.P. |
| Calumnia | Art. 221 C.P. |
| Suplantación | Ley 1273 de 2009 |
| Hostigamiento | Art. 134B C.P. |
| Amenazas | Art. 347 C.P. |
| Concierto para delinquir | Art. 340 C.P. |

La dificultad aumenta en 5 niveles: *Las primeras señales*, *El rumor viral*, *La cuenta fantasma*, *Ataque coordinado* y *El núcleo de la verdad*.

## Funcionalidades

- Árbol **AVL** implementado desde cero (`src/logic/avlTree.ts`), con visualización interactiva y detalle de cada nodo al hacer clic.
- Tutorial guiado paso a paso con el detective Alex, con voz y sonidos.
- Sistema de días con reloj de juego, economía, amonestaciones y sobornos.
- Mapa de investigación y tablero táctico de sospechosos.
- Guardado de partida y **modo competitivo en línea** (Socket.io).
- Opciones de accesibilidad y selección de avatar.

## Tecnologías

TypeScript · React 19 · Vite · Tailwind CSS · Motion · Express · Socket.io

## Estructura

```
src/
  components/   pantallas e interfaz (menú, árbol del caso, mapa, tablero táctico, reporte final…)
  logic/        avlTree.ts (árbol AVL), gameEngine.ts (evidencias), useGameState.ts (estado del juego)
  constants/    datos del juego y utilidades de fecha y hora
  hooks/        voz de Alex, síntesis de voz y multijugador
  types/        tipos de TypeScript
public/         imágenes, personajes y sonidos
server.ts       servidor Express + Vite para desarrollo
```

## Ejecutar localmente

Requiere Node.js 18 o superior.

```bash
npm install
npm run dev
```

Abre http://localhost:3000.

## Equipo

- Christopher Braun
- Sharick Perez ([@Sharick07](https://github.com/Sharick07))
- Emily Prada ([@Milkywayp](https://github.com/Milkywayp)): árbol AVL (corrección y tooltips de nodos), sistema de sospechosos, navegación por teclado en la clasificación, panel de soborno, tablero táctico, integración de Socket.io y lógica del juego.

Proyecto desarrollado en la Universidad del Norte (Barranquilla, Colombia).
