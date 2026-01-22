/**
 * Componente que muestra el header con información del nivel actual
 */
const LevelHeader = ({ levelId, levelName, levelDescription }) => {
  return (
    <div className="level-header">
      <div className="level-title">
        <span className="level-number">Nivel {levelId}</span>
        <span className="level-name">{levelName}</span>
      </div>
      <div className="level-description">{levelDescription}</div>
    </div>
  )
}

export default LevelHeader



