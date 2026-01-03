import Sprite from './Sprite'

/**
 * Componente que muestra la leyenda de tipos de enemigos
 */
const EnemyLegend = ({ hasEnemies }) => {
  if (!hasEnemies) return null

  return (
    <div className="enemy-legend">
      <div className="legend-item">
        <div className="legend-sprite">
          <Sprite type="ENEMY_HORIZONTAL" />
        </div>
        <span>Patrulla H</span>
      </div>
      <div className="legend-item">
        <div className="legend-sprite">
          <Sprite type="ENEMY_VERTICAL" />
        </div>
        <span>Patrulla V</span>
      </div>
      <div className="legend-item">
        <div className="legend-sprite">
          <Sprite type="ENEMY_CHASE" />
        </div>
        <span>¡Persigue!</span>
      </div>
    </div>
  )
}

export default EnemyLegend
