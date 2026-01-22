/**
 * Temas/Biomas para los niveles
 * Cada tema define colores para todos los elementos del juego
 */

export const THEMES = {
  // 🌲 BOSQUE/PASTO - Verde y natural
  FOREST: {
    id: 'forest',
    name: 'Bosque',
    colors: {
      // Fondo y terreno
      floor: '#7ec850',
      floorAlt: '#5a9a38',
      wall: '#4a4a4a',
      wallAccent: '#3d3d3d',
      wallHighlight: '#5c5c5c',
      
      // Jugador
      playerPrimary: '#4fc3f7',
      playerSecondary: '#0288d1',
      playerSkin: '#ffcc80',
      
      // Items
      keyPrimary: '#ffd54f',
      keySecondary: '#ff8f00',
      doorPrimary: '#8d6e63',
      doorSecondary: '#5d4037',
      coinPrimary: '#ce93d8',
      coinSecondary: '#7b1fa2',
      goalPrimary: '#81c784',
      goalSecondary: '#388e3c',
      
      // Peligros
      spikePrimary: '#ef5350',
      spikeSecondary: '#c62828',
      
      // Enemigos
      enemyHPrimary: '#ff7043',
      enemyHSecondary: '#d84315',
      enemyVPrimary: '#b39ddb',
      enemyVSecondary: '#512da8',
      enemyChasePrimary: '#e57373',
      enemyChaseSecondary: '#c62828',
      
      // UI
      gridBorder: '#2d5a1d',
      cellBorder: 'rgba(45, 90, 29, 0.3)',
    }
  },

  // ❄️ NIEVE - Azul y blanco
  SNOW: {
    id: 'snow',
    name: 'Nieve',
    colors: {
      floor: '#e3f2fd',
      floorAlt: '#bbdefb',
      wall: '#546e7a',
      wallAccent: '#37474f',
      wallHighlight: '#78909c',
      
      playerPrimary: '#f44336',
      playerSecondary: '#c62828',
      playerSkin: '#ffcc80',
      
      keyPrimary: '#ffd54f',
      keySecondary: '#ff8f00',
      doorPrimary: '#5d4037',
      doorSecondary: '#3e2723',
      coinPrimary: '#4dd0e1',
      coinSecondary: '#00838f',
      goalPrimary: '#4fc3f7',
      goalSecondary: '#0277bd',
      
      spikePrimary: '#90caf9',
      spikeSecondary: '#1565c0',
      
      enemyHPrimary: '#b0bec5',
      enemyHSecondary: '#546e7a',
      enemyVPrimary: '#e1f5fe',
      enemyVSecondary: '#4fc3f7',
      enemyChasePrimary: '#eceff1',
      enemyChaseSecondary: '#607d8b',
      
      gridBorder: '#1565c0',
      cellBorder: 'rgba(21, 101, 192, 0.2)',
    }
  },

  // 🏜️ DESIERTO - Arena y naranja
  DESERT: {
    id: 'desert',
    name: 'Desierto',
    colors: {
      floor: '#ffe0b2',
      floorAlt: '#ffcc80',
      wall: '#8d6e63',
      wallAccent: '#5d4037',
      wallHighlight: '#a1887f',
      
      playerPrimary: '#29b6f6',
      playerSecondary: '#0277bd',
      playerSkin: '#ffcc80',
      
      keyPrimary: '#ffd54f',
      keySecondary: '#ff8f00',
      doorPrimary: '#6d4c41',
      doorSecondary: '#4e342e',
      coinPrimary: '#ff8a65',
      coinSecondary: '#e64a19',
      goalPrimary: '#ffab40',
      goalSecondary: '#ff6d00',
      
      spikePrimary: '#ff5722',
      spikeSecondary: '#bf360c',
      
      enemyHPrimary: '#ffab91',
      enemyHSecondary: '#e64a19',
      enemyVPrimary: '#d7ccc8',
      enemyVSecondary: '#795548',
      enemyChasePrimary: '#ff7043',
      enemyChaseSecondary: '#bf360c',
      
      gridBorder: '#bf360c',
      cellBorder: 'rgba(191, 54, 12, 0.2)',
    }
  },

  // 🌙 DUNGEON - Mazmorra de piedra gris/púrpura
  DUNGEON: {
    id: 'dungeon',
    name: 'Mazmorra',
    colors: {
      floor: '#4a4a5e',
      floorAlt: '#3d3d50',
      wall: '#2d2d3a',
      wallAccent: '#1f1f28',
      wallHighlight: '#5a5a70',
      
      playerPrimary: '#64b5f6',
      playerSecondary: '#1976d2',
      playerSkin: '#ffcc80',
      
      keyPrimary: '#ffeb3b',
      keySecondary: '#ffc107',
      doorPrimary: '#a1887f',
      doorSecondary: '#6d4c41',
      coinPrimary: '#e040fb',
      coinSecondary: '#aa00ff',
      goalPrimary: '#69f0ae',
      goalSecondary: '#00c853',
      
      spikePrimary: '#ff5252',
      spikeSecondary: '#d32f2f',
      
      enemyHPrimary: '#ff6e40',
      enemyHSecondary: '#ff3d00',
      enemyVPrimary: '#ea80fc',
      enemyVSecondary: '#d500f9',
      enemyChasePrimary: '#ff8a80',
      enemyChaseSecondary: '#ff1744',
      
      gridBorder: '#7c4dff',
      cellBorder: 'rgba(124, 77, 255, 0.3)',
    }
  },

  // 🌸 CANDY - Rosa y colorido
  CANDY: {
    id: 'candy',
    name: 'Dulce',
    colors: {
      floor: '#fce4ec',
      floorAlt: '#f8bbd9',
      wall: '#ad1457',
      wallAccent: '#880e4f',
      wallHighlight: '#c2185b',
      
      playerPrimary: '#7c4dff',
      playerSecondary: '#651fff',
      playerSkin: '#ffcc80',
      
      keyPrimary: '#ffeb3b',
      keySecondary: '#fbc02d',
      doorPrimary: '#f06292',
      doorSecondary: '#c2185b',
      coinPrimary: '#40c4ff',
      coinSecondary: '#0091ea',
      goalPrimary: '#69f0ae',
      goalSecondary: '#00c853',
      
      spikePrimary: '#ff4081',
      spikeSecondary: '#f50057',
      
      enemyHPrimary: '#ea80fc',
      enemyHSecondary: '#aa00ff',
      enemyVPrimary: '#b388ff',
      enemyVSecondary: '#7c4dff',
      enemyChasePrimary: '#ff80ab',
      enemyChaseSecondary: '#ff4081',
      
      gridBorder: '#c2185b',
      cellBorder: 'rgba(194, 24, 91, 0.2)',
    }
  },
}

export default THEMES

