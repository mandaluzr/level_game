import Cell from './Cell'
import { useTheme } from '../context/ThemeContext'

/**
 * Componente que renderiza el grid completo del juego
 */
const GameGrid = ({ levelMap, playerPos, enemies, canAccessGoal, moveCount }) => {
  const theme = useTheme()
  const { colors } = theme

  // Estilos dinámicos basados en el tema
  const gridStyle = {
    '--floor-color': colors.floor,
    '--floor-alt': colors.floorAlt,
    '--wall-color': colors.wall,
    '--wall-accent': colors.wallAccent,
    '--wall-highlight': colors.wallHighlight,
    '--grid-border': colors.gridBorder,
    '--cell-border': colors.cellBorder,
    '--player-primary': colors.playerPrimary,
    '--player-secondary': colors.playerSecondary,
    '--key-primary': colors.keyPrimary,
    '--key-secondary': colors.keySecondary,
    '--door-primary': colors.doorPrimary,
    '--door-secondary': colors.doorSecondary,
    '--coin-primary': colors.coinPrimary,
    '--coin-secondary': colors.coinSecondary,
    '--goal-primary': colors.goalPrimary,
    '--goal-secondary': colors.goalSecondary,
    '--spike-primary': colors.spikePrimary,
    '--spike-secondary': colors.spikeSecondary,
    '--enemy-h-primary': colors.enemyHPrimary,
    '--enemy-h-secondary': colors.enemyHSecondary,
    '--enemy-v-primary': colors.enemyVPrimary,
    '--enemy-v-secondary': colors.enemyVSecondary,
    '--enemy-chase-primary': colors.enemyChasePrimary,
    '--enemy-chase-secondary': colors.enemyChaseSecondary,
  }

  return (
    <div className="game-grid" style={gridStyle}>
      {levelMap.map((row, y) => (
        <div key={y} className="row">
          {row.map((cellType, x) => {
            const isPlayer = playerPos.x === x && playerPos.y === y
            const enemy = enemies.find(e => e.x === x && e.y === y)
            // Patrón de tablero para dar textura
            const isAltTile = (x + y) % 2 === 0

            return (
              <Cell
                key={`${x}-${y}`}
                cellType={cellType}
                x={x}
                y={y}
                isPlayer={isPlayer}
                enemy={enemy}
                canAccessGoal={canAccessGoal}
                playerMoveKey={isPlayer ? moveCount : null}
                isAltTile={isAltTile}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default GameGrid



