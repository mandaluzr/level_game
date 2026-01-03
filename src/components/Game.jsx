import { useGame } from '../hooks/useGame'
import LevelHeader from './LevelHeader'
import GameInfo from './GameInfo'
import GameGrid from './GameGrid'
import LevelSelector from './LevelSelector'
import EnemyLegend from './EnemyLegend'
import FloatingMessage from './FloatingMessage'
import { LevelCompleteOverlay, DeathOverlay, VictoryOverlay } from './Overlay'
import './Game.css'

/**
 * Componente principal del juego
 * Orquesta todos los sub-componentes y usa el hook useGame para la lógica
 */
const Game = () => {
  const {
    // Estado
    currentLevel,
    currentLevelIndex,
    totalLevels,
    playerPos,
    levelMap,
    moves,
    gameState,
    inventory,
    message,
    enemies,
    
    // Métodos
    initLevel,
    nextLevel,
    restartGame,
    selectLevel,
    canAccessGoal,
  } = useGame()

  const isLastLevel = currentLevelIndex >= totalLevels - 1

  const handleRestart = () => {
    restartGame()
    initLevel()
  }

  return (
    <div className="game-container">
      {/* Header con información del nivel */}
      <LevelHeader
        levelId={currentLevel.id}
        levelName={currentLevel.name}
        levelDescription={currentLevel.description}
      />

      {/* Barra de stats e inventario */}
      <GameInfo
        moves={moves}
        inventory={inventory}
        requiredKeys={currentLevel.requiredKeys}
        requiredCoins={currentLevel.requiredCoins}
        onReset={initLevel}
      />

      {/* Mensaje flotante */}
      <FloatingMessage message={message} />

      {/* Grid del juego */}
      <GameGrid
        levelMap={levelMap}
        playerPos={playerPos}
        enemies={enemies}
        canAccessGoal={canAccessGoal()}
      />

      {/* Selector de niveles */}
      <LevelSelector
        currentLevelIndex={currentLevelIndex}
        onSelectLevel={selectLevel}
      />

      {/* Leyenda de enemigos */}
      <EnemyLegend hasEnemies={enemies.length > 0} />

      {/* Overlays según el estado del juego */}
      {gameState === 'levelComplete' && (
        <LevelCompleteOverlay
          levelName={currentLevel.name}
          moves={moves}
          isLastLevel={isLastLevel}
          onNextLevel={nextLevel}
        />
      )}

      {gameState === 'dead' && (
        <DeathOverlay
          message={message}
          onRetry={initLevel}
        />
      )}

      {gameState === 'won' && (
        <VictoryOverlay onRestart={handleRestart} />
      )}
    </div>
  )
}

export default Game
