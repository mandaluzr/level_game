/**
 * Configuración de Sprites - 0x72 Dungeon Tileset II
 * https://0x72.itch.io/dungeontileset-ii
 * 
 * Usamos sprites individuales (no sprite sheet)
 */

// Tamaño base de los sprites (16x16 para personajes, algunos son 16x28)
export const SPRITE_SIZE = 16

// Escala para renderizar
export const SPRITE_SCALE = 2.5

// Usar imágenes individuales
export const USE_INDIVIDUAL_SPRITES = true

// Para compatibilidad con código anterior
export const USE_CSS_FALLBACK = false
export const SPRITE_SHEET_PATH = ''
export const SPRITE_POSITIONS = {}
export const SPRITE_COLUMNS = 1

/**
 * Rutas a los sprites individuales
 * Usamos la carpeta frames/ que tiene todos los sprites separados
 */
export const SPRITE_PATHS = {
  // ===== JUGADOR =====
  PLAYER: '/sprites/frames/wizzard_m_idle_anim_f0.png',
  
  // ===== ITEMS =====
  KEY: '/sprites/frames/flask_yellow.png',        // Usamos poción amarilla como llave
  COIN: '/sprites/frames/coin_anim_f0.png',       // Moneda
  
  // ===== ESTRUCTURAS =====
  DOOR_CLOSED: '/sprites/frames/doors_leaf_closed.png',
  GOAL: '/sprites/frames/floor_stairs.png',       // Escaleras como meta
  
  // ===== PELIGROS =====
  SPIKE: '/sprites/frames/floor_spikes_anim_f0.png',
  
  // ===== ENEMIGOS =====
  ENEMY_HORIZONTAL: '/sprites/frames/chort_idle_anim_f0.png',     // Demonio pequeño
  ENEMY_VERTICAL: '/sprites/frames/necromancer_anim_f0.png',      // Nigromante 
  ENEMY_CHASE: '/sprites/frames/skelet_idle_anim_f0.png',         // Esqueleto
  
  // ===== TERRENO (para referencia, no se usan directamente) =====
  FLOOR: '/sprites/frames/floor_1.png',
  WALL: '/sprites/frames/wall_mid.png',
}

/**
 * Tamaños específicos de sprites (algunos son más altos)
 * { width, height } en píxeles originales
 */
export const SPRITE_DIMENSIONS = {
  PLAYER: { width: 16, height: 28 },
  ENEMY_HORIZONTAL: { width: 16, height: 24 },
  ENEMY_VERTICAL: { width: 16, height: 24 },
  ENEMY_CHASE: { width: 16, height: 16 },
  KEY: { width: 8, height: 16 },
  COIN: { width: 8, height: 8 },
  DOOR_CLOSED: { width: 16, height: 16 },
  GOAL: { width: 16, height: 16 },
  SPIKE: { width: 16, height: 16 },
}

// Mantener CSS_COLORS para fallback
export const CSS_COLORS = {
  PLAYER: { primary: '#4fc3f7', secondary: '#0288d1', accent: '#fff59d' },
  WALL: { primary: '#455a64', secondary: '#263238', accent: '#37474f' },
  KEY: { primary: '#ffd54f', secondary: '#ff8f00', accent: '#fff8e1' },
  DOOR_CLOSED: { primary: '#8d6e63', secondary: '#5d4037', accent: '#d7ccc8' },
  COIN: { primary: '#ce93d8', secondary: '#7b1fa2', accent: '#f3e5f5' },
  GOAL: { primary: '#81c784', secondary: '#388e3c', accent: '#c8e6c9' },
  SPIKE: { primary: '#ef5350', secondary: '#c62828', accent: '#ffcdd2' },
  ENEMY_HORIZONTAL: { primary: '#ff7043', secondary: '#d84315', accent: '#ffccbc' },
  ENEMY_VERTICAL: { primary: '#b39ddb', secondary: '#512da8', accent: '#ede7f6' },
  ENEMY_CHASE: { primary: '#e57373', secondary: '#c62828', accent: '#000' },
}

export default SPRITE_PATHS
