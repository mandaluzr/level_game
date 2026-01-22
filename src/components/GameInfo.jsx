/**
 * Componente que muestra la barra de información del juego
 * (movimientos, inventario, botón de reinicio)
 */
const GameInfo = ({ moves, inventory, requiredKeys, requiredCoins, onReset }) => {
  return (
    <div className="game-info">
      <div className="info-left">
        <span className="stat">👣 {moves}</span>
        
        {requiredKeys > 0 && (
          <span className="stat">🔑 {inventory.keys}/{requiredKeys}</span>
        )}
        
        {requiredCoins > 0 && (
          <span className="stat">💎 {inventory.coins}/{requiredCoins}</span>
        )}
      </div>
      
      <button onClick={onReset} className="reset-btn">
        🔄 Reiniciar (R)
      </button>
    </div>
  )
}

export default GameInfo



