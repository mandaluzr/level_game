# 🎮 Dungeon Escape - Technical Pitch

## Overview

**Dungeon Escape** es un puzzle game 2D estilo roguelike desarrollado en **React** con **Vite**, inspirado en juegos como Ciabatta's Revenge. El jugador navega por dungeons, recolecta llaves, evita enemigos y resuelve puzzles para escapar.

🔗 **Repo:** https://github.com/mandaluzr/level_game  
⏱️ **Tiempo de desarrollo:** ~2 horas  
📦 **Líneas de código:** ~1,500 (sin contar CSS)

---

## 🛠️ Tech Stack

| Tecnología | Uso |
|------------|-----|
| **React 18** | UI y gestión de estado |
| **Vite 5** | Build tool y dev server |
| **JavaScript (ES6+)** | Lógica del juego |
| **CSS3** | Sprites generados con CSS puro + animaciones |
| **Custom Hooks** | Separación de lógica de negocio |

### ¿Por qué estas tecnologías?

- **React** → Renderizado eficiente con Virtual DOM, perfecto para un grid que se actualiza constantemente
- **Vite** → Hot Module Replacement instantáneo, ideal para iterar rápido en game dev
- **CSS Sprites** → Zero dependencies externas, funciona offline, peso mínimo

---

## 🏗️ Arquitectura

```
src/
├── components/          # UI Components (presentational)
│   ├── Game.jsx         # Orquestador principal
│   ├── GameGrid.jsx     # Renderiza el mapa
│   ├── Cell.jsx         # Celda individual
│   ├── Sprite.jsx       # Sistema de sprites
│   ├── Overlay.jsx      # Modales (victoria/muerte)
│   └── ...
├── hooks/
│   └── useGame.js       # Custom hook con TODA la lógica
├── config/
│   └── sprites.js       # Configuración de sprite sheets
└── levels/
    └── levels.js        # Definición de niveles (data-driven)
```

### Separación de Responsabilidades

```
┌─────────────────────────────────────────────────────┐
│                    Game.jsx                          │
│              (Orquesta componentes)                  │
└─────────────────────┬───────────────────────────────┘
                      │
          ┌───────────┴───────────┐
          ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   useGame.js    │     │   Components    │
│   (Lógica)      │     │   (UI pura)     │
│                 │     │                 │
│ • Estado        │     │ • GameGrid     │
│ • Movimiento    │     │ • Cell         │
│ • Colisiones    │     │ • Sprite       │
│ • Enemigos IA   │     │ • Overlays     │
└─────────────────┘     └─────────────────┘
```

---

## 🎯 Patrones de Diseño Utilizados

### 1. Custom Hook Pattern
```javascript
// useGame.js - Encapsula TODA la lógica del juego
export const useGame = () => {
  const [playerPos, setPlayerPos] = useState({ x: 1, y: 1 })
  const [enemies, setEnemies] = useState([])
  const [gameState, setGameState] = useState('playing')
  
  // Toda la lógica aquí...
  
  return {
    playerPos, enemies, gameState,
    movePlayer, initLevel, nextLevel
  }
}
```
**Beneficio:** El componente `Game.jsx` queda limpio, solo orquesta UI.

### 2. Data-Driven Design
```javascript
// levels.js - Los niveles son pura data
const LEVELS = [
  {
    id: 1,
    name: "El Comienzo",
    playerStart: { x: 1, y: 1 },
    requiredKeys: 0,
    enemies: [],
    map: [
      [1, 1, 1, 1, 1],
      [1, 0, 0, 0, 1],
      [1, 0, 0, 2, 1],
      [1, 1, 1, 1, 1],
    ],
  },
  // ... más niveles
]
```
**Beneficio:** Agregar niveles es solo agregar objetos, sin tocar código.

### 3. Component Composition
```jsx
// Componentes pequeños y reutilizables
<GameGrid>
  {levelMap.map((row, y) => (
    <Cell key={y} cellType={cell} isPlayer={...}>
      <Sprite type="PLAYER" animated />
    </Cell>
  ))}
</GameGrid>
```

### 4. Strategy Pattern (Enemigos)
```javascript
// Diferentes comportamientos según el patrón
const ENEMY_PATTERNS = {
  HORIZONTAL: 'horizontal',  // Patrulla izq-der
  VERTICAL: 'vertical',      // Patrulla arriba-abajo
  CHASE: 'chase',            // Persigue al jugador (pathfinding simple)
}

// El mismo código maneja todos los tipos
const moveEnemy = (enemy) => {
  switch (enemy.pattern) {
    case HORIZONTAL: return moveHorizontal(enemy)
    case VERTICAL: return moveVertical(enemy)
    case CHASE: return chasePlayer(enemy, playerPos)
  }
}
```

---

## 🧠 Decisiones Técnicas Interesantes

### 1. Sistema de Sprites Dual

El juego soporta **dos modos de sprites**:

```javascript
// config/sprites.js
export const USE_CSS_FALLBACK = true  // CSS sprites
export const USE_CSS_FALLBACK = false // Sprite sheet real
```

**CSS Sprites (Fallback):**
```css
.css-sprite.player .hat {
  background: var(--secondary);
  clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
}
```
- Zero dependencias de assets externos
- Funciona offline
- Personajes creados con CSS puro (clip-path, gradients, transforms)

**Sprite Sheet (Kenney):**
```javascript
const SPRITE_POSITIONS = {
  PLAYER: { x: 1, y: 7 },  // Columna 1, Fila 7 del sheet
  ENEMY: { x: 4, y: 8 },
}
```
- Soporte para sprite sheets de 8x8 o 16x16 px
- Escala configurable (x5 por defecto)
- Posiciones definidas en config, fácil de ajustar

### 2. Game Loop con useEffect + setInterval

```javascript
// Cada enemigo tiene su propio intervalo independiente
useEffect(() => {
  const intervals = enemies.map((enemy, index) => {
    return setInterval(() => {
      moveEnemy(enemy)
      checkCollision()
    }, enemy.speed) // Velocidad individual por enemigo
  })
  
  return () => intervals.forEach(clearInterval)
}, [enemies.length])
```

**¿Por qué no requestAnimationFrame?**
- Los puzzles no necesitan 60fps
- Intervalos separados permiten velocidades diferentes por enemigo
- Más simple de debuggear

### 3. Refs para Evitar Stale Closures

```javascript
const playerPosRef = useRef(playerPos)

useEffect(() => {
  playerPosRef.current = playerPos
}, [playerPos])

// En el interval del enemigo:
setInterval(() => {
  // ❌ playerPos sería stale
  // ✅ playerPosRef.current siempre actualizado
  chasePlayer(enemy, playerPosRef.current)
}, speed)
```

### 4. Tipos de Celda como Constantes

```javascript
export const CELL_TYPES = {
  FLOOR: 0,   // Caminable
  WALL: 1,    // Bloquea
  GOAL: 2,    // Meta
  KEY: 3,     // Recolectable
  DOOR: 4,    // Requiere llave
  ENEMY: 5,   // (legacy, ahora son dinámicos)
  COIN: 6,    // Gema
  SPIKE: 7,   // Trampa mortal
}
```
Los mapas son arrays 2D de números → fácil de visualizar y editar.

---

## 🎮 Mecánicas del Juego

| Mecánica | Implementación |
|----------|----------------|
| **Movimiento** | Keyboard events (WASD/Arrows) → actualiza `playerPos` |
| **Colisiones** | Verifica `CELL_TYPES` antes de mover |
| **Recolección** | Al entrar a celda KEY/COIN, actualiza inventario y limpia celda |
| **Puertas** | Requiere `inventory.keys > 0`, consume llave al abrir |
| **Enemigos** | Intervalos independientes, 3 patrones de movimiento |
| **Victoria** | Llegar a GOAL con requisitos cumplidos |
| **Muerte** | Colisión con ENEMY o SPIKE |

---

## 📊 Performance

- **Bundle size:** ~150KB (sin node_modules)
- **Render:** Solo re-renderiza celdas afectadas (Virtual DOM diffing)
- **Memory:** ~10MB en runtime
- **FPS:** 60fps estable (CSS animations hardware-accelerated)

---

## 🚀 Posibles Mejoras Futuras

1. **Level Editor** → Crear niveles visualmente
2. **LocalStorage** → Guardar progreso
3. **Pathfinding A*** → Enemigos más inteligentes
4. **Sonido** → Web Audio API
5. **Mobile** → Touch controls
6. **Multiplayer** → WebSockets para co-op

---

## 🎯 Conclusiones

### Lo que aprendí/apliqué:

1. **Custom Hooks** para separar lógica de UI
2. **Data-driven design** para contenido extensible
3. **CSS sprites** como alternativa a assets externos
4. **Refs** para evitar stale closures en intervals
5. **Component composition** para UI modular

### El poder de React para Game Dev:

- ✅ Perfecto para juegos turn-based o puzzle
- ✅ Hot reload acelera iteración
- ✅ Componentización natural para UI de juegos
- ⚠️ No ideal para juegos que requieren 60fps constante (usar Canvas/WebGL)

---

## 🎬 Demo

```bash
git clone https://github.com/mandaluzr/level_game.git
cd level_game
npm install
npm run dev
# Abrir http://localhost:5173
```

**Controles:** WASD o Flechas | R para reiniciar

---

*Desarrollado con React + Vite en ~2 horas* 🚀


