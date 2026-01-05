import Cell from './Cell'

/**
 * Componente que renderiza el grid completo del juego
 */
const GameGrid = ({ levelMap, playerPos, enemies, canAccessGoal }) => {
  return (
    <div className="game-grid">
      {levelMap.map((row, y) => (
        <div key={y} className="row">
          {row.map((cellType, x) => {
            const isPlayer = playerPos.x === x && playerPos.y === y
            const enemy = enemies.find(e => e.x === x && e.y === y)

            return (
              <Cell
                key={`${x}-${y}`}
                cellType={cellType}
                x={x}
                y={y}
                isPlayer={isPlayer}
                enemy={enemy}
                canAccessGoal={canAccessGoal}
              />
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default GameGrid


