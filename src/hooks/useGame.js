import { useState, useEffect, useCallback, useMemo, useRef } from 'react'
import { LEVELS, CELL_TYPES, ENEMY_PATTERNS } from '../levels/levels'

/**
 * Custom hook que maneja toda la lógica del juego
 */
export const useGame = () => {
  const [currentLevelIndex, setCurrentLevelIndex] = useState(0)
  const [playerPos, setPlayerPos] = useState({ x: 1, y: 1 })
  const [levelMap, setLevelMap] = useState([])
  const [moves, setMoves] = useState(0)
  const [gameState, setGameState] = useState('playing')
  const [inventory, setInventory] = useState({ keys: 0, coins: 0 })
  const [message, setMessage] = useState('')
  const [enemies, setEnemies] = useState([])

  // Refs para acceso en intervalos
  const playerPosRef = useRef(playerPos)
  const gameStateRef = useRef(gameState)
  const levelMapRef = useRef(levelMap)

  // Mantener refs actualizados
  useEffect(() => { playerPosRef.current = playerPos }, [playerPos])
  useEffect(() => { gameStateRef.current = gameState }, [gameState])
  useEffect(() => { levelMapRef.current = levelMap }, [levelMap])

  const currentLevel = useMemo(() => LEVELS[currentLevelIndex], [currentLevelIndex])
  const totalLevels = LEVELS.length

  // Mostrar mensaje temporal
  const showMessage = useCallback((msg, duration = 1500) => {
    setMessage(msg)
    setTimeout(() => setMessage(''), duration)
  }, [])

  // Inicializar nivel
  const initLevel = useCallback(() => {
    const level = LEVELS[currentLevelIndex]
    const mapCopy = level.map.map(row => [...row])
    
    setLevelMap(mapCopy)
    setPlayerPos({ ...level.playerStart })
    setMoves(0)
    setGameState('playing')
    setInventory({ keys: 0, coins: 0 })
    setMessage('')

    const initialEnemies = level.enemies.map((enemy, index) => ({
      id: index,
      x: enemy.x,
      y: enemy.y,
      pattern: enemy.pattern,
      speed: enemy.speed,
      direction: enemy.pattern === ENEMY_PATTERNS.HORIZONTAL ? 1 :
                 enemy.pattern === ENEMY_PATTERNS.VERTICAL ? 1 : 0,
    }))
    setEnemies(initialEnemies)
  }, [currentLevelIndex])

  useEffect(() => {
    initLevel()
  }, [initLevel])

  // Verificar si puede acceder a la meta
  const canAccessGoal = useCallback(() => {
    return inventory.keys >= currentLevel.requiredKeys &&
           inventory.coins >= currentLevel.requiredCoins
  }, [inventory, currentLevel])

  // Verificar colisión con enemigos
  const checkEnemyCollision = useCallback((px, py, enemyList) => {
    return enemyList.some(enemy => enemy.x === px && enemy.y === py)
  }, [])

  // Mover un enemigo
  const moveEnemy = useCallback((enemy, playerP, map) => {
    let newX = enemy.x
    let newY = enemy.y
    let newDirection = enemy.direction

    const canMoveTo = (x, y) => {
      if (y < 0 || y >= map.length || x < 0 || x >= map[0].length) return false
      const cell = map[y][x]
      return cell !== CELL_TYPES.WALL && cell !== CELL_TYPES.DOOR && cell !== CELL_TYPES.SPIKE
    }

    if (enemy.pattern === ENEMY_PATTERNS.HORIZONTAL) {
      const nextX = enemy.x + enemy.direction
      if (canMoveTo(nextX, enemy.y)) {
        newX = nextX
      } else {
        newDirection = -enemy.direction
        const reverseX = enemy.x + newDirection
        if (canMoveTo(reverseX, enemy.y)) {
          newX = reverseX
        }
      }
    } else if (enemy.pattern === ENEMY_PATTERNS.VERTICAL) {
      const nextY = enemy.y + enemy.direction
      if (canMoveTo(enemy.x, nextY)) {
        newY = nextY
      } else {
        newDirection = -enemy.direction
        const reverseY = enemy.y + newDirection
        if (canMoveTo(enemy.x, reverseY)) {
          newY = reverseY
        }
      }
    } else if (enemy.pattern === ENEMY_PATTERNS.CHASE) {
      const dx = playerP.x - enemy.x
      const dy = playerP.y - enemy.y

      if (Math.abs(dx) >= Math.abs(dy)) {
        const moveX = dx > 0 ? 1 : -1
        if (canMoveTo(enemy.x + moveX, enemy.y)) {
          newX = enemy.x + moveX
        } else if (dy !== 0) {
          const moveY = dy > 0 ? 1 : -1
          if (canMoveTo(enemy.x, enemy.y + moveY)) {
            newY = enemy.y + moveY
          }
        }
      } else {
        const moveY = dy > 0 ? 1 : -1
        if (canMoveTo(enemy.x, enemy.y + moveY)) {
          newY = enemy.y + moveY
        } else if (dx !== 0) {
          const moveX = dx > 0 ? 1 : -1
          if (canMoveTo(enemy.x + moveX, enemy.y)) {
            newX = enemy.x + moveX
          }
        }
      }
    }

    return { ...enemy, x: newX, y: newY, direction: newDirection }
  }, [])

  // Loop de movimiento de enemigos
  useEffect(() => {
    if (gameState !== 'playing' || enemies.length === 0) return

    const intervals = enemies.map((enemy, index) => {
      return setInterval(() => {
        if (gameStateRef.current !== 'playing') return

        setEnemies(currentEnemies => {
          const updatedEnemies = currentEnemies.map((e, i) => {
            if (i !== index) return e
            return moveEnemy(e, playerPosRef.current, levelMapRef.current)
          })

          const playerP = playerPosRef.current
          if (updatedEnemies.some(e => e.x === playerP.x && e.y === playerP.y)) {
            setGameState('dead')
            setMessage('💀 ¡Un enemigo te atrapó!')
          }

          return updatedEnemies
        })
      }, enemy.speed)
    })

    return () => intervals.forEach(interval => clearInterval(interval))
  }, [gameState, enemies.length, moveEnemy, currentLevelIndex])

  // Procesar movimiento del jugador
  const movePlayer = useCallback((dx, dy) => {
    if (gameState !== 'playing') return

    const newX = playerPos.x + dx
    const newY = playerPos.y + dy

    if (newY < 0 || newY >= levelMap.length || newX < 0 || newX >= levelMap[0].length) {
      return
    }

    const targetCell = levelMap[newY][newX]

    if (targetCell === CELL_TYPES.WALL) return

    if (targetCell === CELL_TYPES.DOOR) {
      if (inventory.keys > 0) {
        setInventory(inv => ({ ...inv, keys: inv.keys - 1 }))
        setLevelMap(map => {
          const newMap = map.map(row => [...row])
          newMap[newY][newX] = CELL_TYPES.FLOOR
          return newMap
        })
        showMessage('🔓 ¡Puerta abierta!')
      } else {
        showMessage('🔒 Necesitas una llave')
        return
      }
    }

    if (targetCell === CELL_TYPES.SPIKE) {
      setPlayerPos({ x: newX, y: newY })
      setGameState('dead')
      setMessage('💀 ¡Caíste en una trampa!')
      return
    }

    if (checkEnemyCollision(newX, newY, enemies)) {
      setPlayerPos({ x: newX, y: newY })
      setGameState('dead')
      setMessage('💀 ¡Un enemigo te atrapó!')
      return
    }

    if (targetCell === CELL_TYPES.KEY) {
      setInventory(inv => ({ ...inv, keys: inv.keys + 1 }))
      setLevelMap(map => {
        const newMap = map.map(row => [...row])
        newMap[newY][newX] = CELL_TYPES.FLOOR
        return newMap
      })
      showMessage('🔑 ¡Llave recogida!')
    }

    if (targetCell === CELL_TYPES.COIN) {
      setInventory(inv => ({ ...inv, coins: inv.coins + 1 }))
      setLevelMap(map => {
        const newMap = map.map(row => [...row])
        newMap[newY][newX] = CELL_TYPES.FLOOR
        return newMap
      })
      showMessage('💎 ¡Gema recogida!')
    }

    if (targetCell === CELL_TYPES.GOAL) {
      if (canAccessGoal()) {
        setPlayerPos({ x: newX, y: newY })
        setGameState('levelComplete')
        return
      } else {
        const missing = []
        if (inventory.keys < currentLevel.requiredKeys) {
          missing.push(`${currentLevel.requiredKeys - inventory.keys} 🔑`)
        }
        if (inventory.coins < currentLevel.requiredCoins) {
          missing.push(`${currentLevel.requiredCoins - inventory.coins} 💎`)
        }
        showMessage(`Necesitas: ${missing.join(', ')}`, 2000)
        return
      }
    }

    setPlayerPos({ x: newX, y: newY })
    setMoves(m => m + 1)
  }, [playerPos, levelMap, gameState, inventory, canAccessGoal, currentLevel, enemies, checkEnemyCollision, showMessage])

  // Siguiente nivel
  const nextLevel = useCallback(() => {
    if (currentLevelIndex < LEVELS.length - 1) {
      setCurrentLevelIndex(i => i + 1)
    } else {
      setGameState('won')
    }
  }, [currentLevelIndex])

  // Reiniciar desde el principio
  const restartGame = useCallback(() => {
    setCurrentLevelIndex(0)
  }, [])

  // Seleccionar nivel
  const selectLevel = useCallback((index) => {
    if (index <= currentLevelIndex) {
      setCurrentLevelIndex(index)
    }
  }, [currentLevelIndex])

  // Manejar teclas
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState === 'levelComplete') {
        if (e.key === 'Enter' || e.key === ' ') {
          nextLevel()
        }
        return
      }

      if (gameState === 'dead' || gameState === 'won') {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'r' || e.key === 'R') {
          if (gameState === 'won') {
            restartGame()
          }
          initLevel()
        }
        return
      }

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault()
          movePlayer(0, -1)
          break
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault()
          movePlayer(0, 1)
          break
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault()
          movePlayer(-1, 0)
          break
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault()
          movePlayer(1, 0)
          break
        case 'r':
        case 'R':
          initLevel()
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [movePlayer, initLevel, gameState, nextLevel, restartGame])

  return {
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
  }
}

export default useGame



