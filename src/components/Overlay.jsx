/**
 * Componente base para overlays del juego
 */
const Overlay = ({ children, variant = 'default' }) => {
  return (
    <div className="overlay">
      <div className={`overlay-content ${variant}`}>
        {children}
      </div>
    </div>
  )
}

/**
 * Overlay de nivel completado
 */
export const LevelCompleteOverlay = ({ levelName, moves, isLastLevel, onNextLevel }) => {
  return (
    <Overlay variant="success">
      <h2>🎉 ¡Nivel Completado!</h2>
      <p>Completaste "{levelName}" en {moves} movimientos</p>
      <button onClick={onNextLevel} className="action-btn">
        {isLastLevel ? '🏆 Finalizar' : '➡️ Siguiente Nivel'}
      </button>
      <small>Presiona ENTER para continuar</small>
    </Overlay>
  )
}

/**
 * Overlay de muerte/game over
 */
export const DeathOverlay = ({ message, onRetry }) => {
  return (
    <Overlay variant="failure">
      <h2>💀 ¡Game Over!</h2>
      <p>{message}</p>
      <button onClick={onRetry} className="action-btn">
        🔄 Intentar de nuevo
      </button>
      <small>Presiona R o ENTER para reiniciar</small>
    </Overlay>
  )
}

/**
 * Overlay de victoria final
 */
export const VictoryOverlay = ({ onRestart }) => {
  return (
    <Overlay variant="victory">
      <h2>🏆 ¡VICTORIA!</h2>
      <p>¡Has completado todos los niveles!</p>
      <p>Eres un verdadero héroe 🦸</p>
      <button onClick={onRestart} className="action-btn">
        🔁 Jugar de nuevo
      </button>
    </Overlay>
  )
}

export default Overlay



