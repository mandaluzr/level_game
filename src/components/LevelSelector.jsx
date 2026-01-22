import { LEVELS } from '../levels/levels'

/**
 * Componente que muestra los botones para seleccionar niveles
 */
const LevelSelector = ({ currentLevelIndex, onSelectLevel }) => {
  return (
    <div className="level-selector">
      {LEVELS.map((level, index) => {
        const isActive = index === currentLevelIndex
        const isUnlocked = index <= currentLevelIndex

        return (
          <button
            key={level.id}
            className={`level-btn ${isActive ? 'active' : ''} ${isUnlocked ? 'unlocked' : 'locked'}`}
            onClick={() => isUnlocked && onSelectLevel(index)}
            disabled={!isUnlocked}
          >
            {isUnlocked ? level.id : '🔒'}
          </button>
        )
      })}
    </div>
  )
}

export default LevelSelector



