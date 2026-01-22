import { CELL_TYPES, ENEMY_PATTERNS } from '../levels/levels'
import Sprite from './Sprite'

/**
 * Mapea el patrón de enemigo al tipo de sprite
 */
const getEnemySpriteType = (pattern) => {
  switch (pattern) {
    case ENEMY_PATTERNS.HORIZONTAL:
      return 'ENEMY_HORIZONTAL'
    case ENEMY_PATTERNS.VERTICAL:
      return 'ENEMY_VERTICAL'
    case ENEMY_PATTERNS.CHASE:
      return 'ENEMY_CHASE'
    default:
      return 'ENEMY_HORIZONTAL'
  }
}

/**
 * Componente que renderiza una celda individual del grid
 */
const Cell = ({ cellType, x, y, isPlayer, enemy, canAccessGoal, playerMoveKey, isAltTile }) => {
  let cellClass = 'cell'
  if (cellType === CELL_TYPES.WALL) cellClass += ' wall'
  if (cellType === CELL_TYPES.GOAL) cellClass += ' goal'
  if (cellType === CELL_TYPES.SPIKE) cellClass += ' spike'
  if (enemy) cellClass += ' enemy'
  if (isPlayer) cellClass += ' has-player'
  if (isAltTile && cellType !== CELL_TYPES.WALL) cellClass += ' alt-tile'

  return (
    <div className={cellClass}>
      {/* Jugador - key fuerza re-render para trigger de animación */}
      {isPlayer && (
        <Sprite 
          key={playerMoveKey} 
          type="PLAYER" 
          animated 
          className="player-sprite jumping" 
        />
      )}

      {/* Enemigo */}
      {enemy && !isPlayer && (
        <Sprite 
          type={getEnemySpriteType(enemy.pattern)} 
          animated 
          className="enemy-sprite-container" 
        />
      )}

      {/* Meta/Portal de salida */}
      {!isPlayer && !enemy && cellType === CELL_TYPES.GOAL && (
        <Sprite 
          type="GOAL" 
          animated 
          className={`goal-sprite-container ${canAccessGoal ? 'accessible' : 'locked'}`} 
        />
      )}

      {/* Llave */}
      {!isPlayer && !enemy && cellType === CELL_TYPES.KEY && (
        <Sprite type="KEY" animated className="item-sprite-container" />
      )}

      {/* Puerta bloqueada */}
      {!isPlayer && !enemy && cellType === CELL_TYPES.DOOR && (
        <Sprite type="DOOR_CLOSED" className="item-sprite-container" />
      )}

      {/* Moneda/Gema */}
      {!isPlayer && !enemy && cellType === CELL_TYPES.COIN && (
        <Sprite type="COIN" animated className="item-sprite-container" />
      )}

      {/* Trampa */}
      {!isPlayer && !enemy && cellType === CELL_TYPES.SPIKE && (
        <Sprite type="SPIKE" animated className="item-sprite-container" />
      )}
    </div>
  )
}

export default Cell
