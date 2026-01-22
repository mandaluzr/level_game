// Tipos de celdas
export const CELL_TYPES = {
  FLOOR: 0,      // Suelo (puede caminar)
  WALL: 1,       // Pared (bloquea)
  GOAL: 2,       // Meta/Salida
  KEY: 3,        // Llave
  DOOR: 4,       // Puerta (necesita llave)
  ENEMY: 5,      // Enemigo (marcador inicial, se remueve al crear enemigo móvil)
  COIN: 6,       // Moneda/Coleccionable
  SPIKE: 7,      // Trampa/Pinchos
}

// Tipos de movimiento de enemigos
export const ENEMY_PATTERNS = {
  HORIZONTAL: 'horizontal',  // Izquierda-Derecha
  VERTICAL: 'vertical',      // Arriba-Abajo
  CHASE: 'chase',            // Persigue al jugador
}

// Sprites para cada tipo (emojis por ahora, luego sprites reales)
export const SPRITES = {
  [CELL_TYPES.FLOOR]: null,
  [CELL_TYPES.WALL]: '🧱',
  [CELL_TYPES.GOAL]: '🚪',
  [CELL_TYPES.KEY]: '🔑',
  [CELL_TYPES.DOOR]: '🔒',
  [CELL_TYPES.ENEMY]: '👾',
  [CELL_TYPES.COIN]: '💎',
  [CELL_TYPES.SPIKE]: '⚡',
  PLAYER: '🧙',
  ENEMY_HORIZONTAL: '👹',
  ENEMY_VERTICAL: '👻',
  ENEMY_CHASE: '💀',
}

// Definición de niveles
export const LEVELS = [
  // ============ NIVEL 1: Tutorial - Solo moverse (BOSQUE) ============
  {
    id: 1,
    name: "El Comienzo",
    description: "Llega a la puerta de salida",
    theme: 'FOREST',
    playerStart: { x: 1, y: 1 },
    requiredKeys: 0,
    requiredCoins: 0,
    enemies: [],
    map: [
      [1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 2, 1],
      [1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },

  // ============ NIVEL 2: Introducción a llaves (BOSQUE) ============
  {
    id: 2,
    name: "La Primera Llave",
    description: "Recoge la llave para abrir la puerta",
    theme: 'FOREST',
    playerStart: { x: 1, y: 1 },
    requiredKeys: 0,
    requiredCoins: 0,
    enemies: [],
    map: [
      [1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 1, 1, 1, 1],
      [1, 0, 3, 0, 1, 1, 2, 1],
      [1, 0, 0, 0, 0, 0, 4, 1],
      [1, 0, 0, 0, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },

  // ============ NIVEL 3: Primer enemigo móvil (BOSQUE) ============
  {
    id: 3,
    name: "El Guardián",
    description: "¡Cuidado! El enemigo patrulla horizontalmente",
    theme: 'FOREST',
    playerStart: { x: 1, y: 4 },
    requiredKeys: 0,
    requiredCoins: 0,
    enemies: [
      { x: 3, y: 2, pattern: ENEMY_PATTERNS.HORIZONTAL, speed: 600 }
    ],
    map: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 2, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },

  // ============ NIVEL 4: Enemigo vertical (NIEVE) ============
  {
    id: 4,
    name: "Montaña Helada",
    description: "Recoge la llave, esquiva al fantasma y escapa",
    theme: 'SNOW',
    playerStart: { x: 1, y: 4 },
    requiredKeys: 0,
    requiredCoins: 0,
    enemies: [
      { x: 4, y: 2, pattern: ENEMY_PATTERNS.VERTICAL, speed: 500 }
    ],
    map: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 1, 1, 1, 1],
      [1, 0, 1, 1, 0, 0, 1, 2, 1, 1],
      [1, 0, 0, 3, 0, 0, 1, 4, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },

  // ============ NIVEL 5: Múltiples enemigos (NIEVE) ============
  {
    id: 5,
    name: "Ventisca Doble",
    description: "Dos guardianes protegen el tesoro helado",
    theme: 'SNOW',
    playerStart: { x: 1, y: 1 },
    requiredKeys: 0,
    requiredCoins: 3,
    enemies: [
      { x: 4, y: 2, pattern: ENEMY_PATTERNS.HORIZONTAL, speed: 500 },
      { x: 6, y: 4, pattern: ENEMY_PATTERNS.VERTICAL, speed: 600 }
    ],
    map: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 6, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 1, 1, 0, 0, 0, 6, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 6, 0, 0, 0, 0, 0, 0, 2, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },

  // ============ NIVEL 6: Trampas + Enemigos (DESIERTO) ============
  {
    id: 6,
    name: "Arenas Mortales",
    description: "Esquiva trampas y enemigos del desierto",
    theme: 'DESERT',
    playerStart: { x: 1, y: 1 },
    requiredKeys: 0,
    requiredCoins: 0,
    enemies: [
      { x: 4, y: 2, pattern: ENEMY_PATTERNS.HORIZONTAL, speed: 450 }
    ],
    map: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 7, 0, 0, 0, 7, 0, 3, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 7, 0, 7, 0, 7, 0, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 4, 2, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },

  // ============ NIVEL 7: El perseguidor (DESIERTO) ============
  {
    id: 7,
    name: "Tormenta de Arena",
    description: "¡Este enemigo te sigue! Recoge las gemas rápido",
    theme: 'DESERT',
    playerStart: { x: 1, y: 1 },
    requiredKeys: 0,
    requiredCoins: 4,
    enemies: [
      { x: 8, y: 5, pattern: ENEMY_PATTERNS.CHASE, speed: 700 }
    ],
    map: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 6, 1],
      [1, 0, 1, 1, 0, 1, 1, 0, 0, 1],
      [1, 6, 1, 0, 0, 0, 1, 0, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 6, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 0, 1],
      [1, 6, 0, 0, 0, 0, 0, 0, 2, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },

  // ============ NIVEL 8: El Laberinto (MAZMORRA) ============
  {
    id: 8,
    name: "La Mazmorra",
    description: "Recoge 2 llaves, 2 gemas y escapa",
    theme: 'DUNGEON',
    playerStart: { x: 1, y: 1 },
    requiredKeys: 0,
    requiredCoins: 2,
    enemies: [
      { x: 5, y: 3, pattern: ENEMY_PATTERNS.HORIZONTAL, speed: 500 },
      { x: 3, y: 6, pattern: ENEMY_PATTERNS.VERTICAL, speed: 550 }
    ],
    map: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 1, 0, 6, 0, 0, 3, 0, 1],
      [1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1],
      [1, 0, 1, 0, 0, 0, 0, 0, 0, 4, 0, 1],
      [1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 7, 1, 2, 1],
      [1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 4, 1],
      [1, 3, 0, 0, 1, 6, 0, 0, 0, 1, 1, 1],
      [1, 0, 0, 0, 1, 0, 0, 7, 0, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },

  // ============ NIVEL 9: Desafío Final (CANDY) ============
  {
    id: 9,
    name: "Reino Dulce",
    description: "El desafío final: 3 llaves, 4 gemas ¡y un perseguidor!",
    theme: 'CANDY',
    playerStart: { x: 1, y: 8 },
    requiredKeys: 0,
    requiredCoins: 4,
    enemies: [
      { x: 5, y: 3, pattern: ENEMY_PATTERNS.HORIZONTAL, speed: 400 },
      { x: 8, y: 6, pattern: ENEMY_PATTERNS.VERTICAL, speed: 450 },
      { x: 2, y: 7, pattern: ENEMY_PATTERNS.CHASE, speed: 800 }
    ],
    map: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 4, 1],
      [1, 0, 1, 1, 0, 0, 0, 1, 6, 1, 4, 1],
      [1, 0, 1, 3, 0, 1, 0, 1, 0, 1, 4, 1],
      [1, 0, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1],
      [1, 6, 0, 7, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 0, 1, 1, 1, 0, 1, 0, 3, 0, 1],
      [1, 0, 0, 7, 6, 3, 0, 7, 0, 6, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    ],
  },
]

export default LEVELS
