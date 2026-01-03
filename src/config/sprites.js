/**
 * Configuración del Sprite Sheet - Kenney Micro Roguelike
 * https://kenney.nl/assets/micro-roguelike
 * 
 * Sprites de 8x8 píxeles, 20 columnas coloreadas + 20 azules
 */

// Tamaño de cada sprite en el sheet (8x8 para Micro Roguelike)
export const SPRITE_SIZE = 8

// Escala para renderizar
export const SPRITE_SCALE = 5

// Número de columnas en el sprite sheet completo (coloreado + azul)
export const SPRITE_COLUMNS = 40

// Ruta al sprite sheet
export const SPRITE_SHEET_PATH = '/sprites/colored_tilemap.png'

// false = usar sprite sheet, true = usar CSS fallback
export const USE_CSS_FALLBACK = true

/**
 * Posiciones de cada sprite en el sheet (Kenney Micro Roguelike)
 * { x, y } = columna, fila (0-indexed)
 * 
 * Solo usamos la parte coloreada (primeras 20 columnas)
 */
export const SPRITE_POSITIONS = {
  // ===== JUGADOR =====
  // Fila 7: Personajes - caballero(0), mago(1), guerrero(2)
  PLAYER: { x: 1, y: 7 },           // Mago con túnica azul

  // ===== TERRENO =====
  // Fila 0: Paredes
  FLOOR: { x: 4, y: 0 },            // Suelo gris claro
  WALL: { x: 1, y: 0 },             // Pared ladrillo gris

  // ===== OBJETOS =====
  // Fila 5: Items
  KEY: { x: 5, y: 5 },              // Llave dorada
  COIN: { x: 0, y: 5 },             // Gema/diamante
  
  // Fila 1: Puertas y escaleras
  DOOR_CLOSED: { x: 6, y: 1 },      // Puerta cerrada
  GOAL: { x: 8, y: 1 },             // Escaleras (salida)

  // ===== PELIGROS =====
  // Fila 4: Trampas
  SPIKE: { x: 0, y: 4 },            // Pinchos

  // ===== ENEMIGOS =====
  // Fila 8: Monstruos
  ENEMY_HORIZONTAL: { x: 4, y: 8 }, // Demonio rojo
  ENEMY_VERTICAL: { x: 6, y: 8 },   // Fantasma blanco
  ENEMY_CHASE: { x: 8, y: 8 },      // Esqueleto
}

/**
 * Colores para el fallback CSS
 */
export const CSS_COLORS = {
  PLAYER: {
    primary: '#4fc3f7',
    secondary: '#0288d1',
    accent: '#fff59d',
  },
  WALL: {
    primary: '#455a64',
    secondary: '#263238',
    accent: '#37474f',
  },
  KEY: {
    primary: '#ffd54f',
    secondary: '#ff8f00',
    accent: '#fff8e1',
  },
  DOOR_CLOSED: {
    primary: '#8d6e63',
    secondary: '#5d4037',
    accent: '#d7ccc8',
  },
  COIN: {
    primary: '#ce93d8',
    secondary: '#7b1fa2',
    accent: '#f3e5f5',
  },
  GOAL: {
    primary: '#81c784',
    secondary: '#388e3c',
    accent: '#c8e6c9',
  },
  SPIKE: {
    primary: '#ef5350',
    secondary: '#c62828',
    accent: '#ffcdd2',
  },
  ENEMY_HORIZONTAL: {
    primary: '#ff7043',
    secondary: '#d84315',
    accent: '#ffccbc',
  },
  ENEMY_VERTICAL: {
    primary: '#b39ddb',
    secondary: '#512da8',
    accent: '#ede7f6',
  },
  ENEMY_CHASE: {
    primary: '#e57373',
    secondary: '#c62828',
    accent: '#000',
  },
}

export default SPRITE_POSITIONS
