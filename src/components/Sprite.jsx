import { useState, useEffect } from 'react'
import { 
  SPRITE_SIZE, 
  SPRITE_SCALE, 
  SPRITE_SHEET_PATH,
  SPRITE_POSITIONS,
  SPRITE_COLUMNS,
  CSS_COLORS,
  USE_CSS_FALLBACK 
} from '../config/sprites'
import './Sprite.css'

/**
 * Componente que renderiza un sprite del sprite sheet
 */
const Sprite = ({ type, animated = false, className = '' }) => {
  const [spriteSheetLoaded, setSpriteSheetLoaded] = useState(!USE_CSS_FALLBACK)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    if (USE_CSS_FALLBACK) {
      setSpriteSheetLoaded(false)
      return
    }

    const img = new Image()
    img.onload = () => {
      setSpriteSheetLoaded(true)
      setHasError(false)
    }
    img.onerror = () => {
      setSpriteSheetLoaded(false)
      setHasError(true)
    }
    img.src = SPRITE_SHEET_PATH
  }, [])

  const position = SPRITE_POSITIONS[type]
  const colors = CSS_COLORS[type]
  const size = SPRITE_SIZE * SPRITE_SCALE

  // Renderizar con sprite sheet real
  if (spriteSheetLoaded && position && !hasError) {
    const bgPosX = -position.x * SPRITE_SIZE * SPRITE_SCALE
    const bgPosY = -position.y * SPRITE_SIZE * SPRITE_SCALE
    const sheetWidth = SPRITE_SIZE * SPRITE_COLUMNS * SPRITE_SCALE

    return (
      <div
        className={`sprite sprite-sheet ${className} ${animated ? 'animated' : ''}`}
        style={{
          width: size,
          height: size,
          backgroundImage: `url(${SPRITE_SHEET_PATH})`,
          backgroundPosition: `${bgPosX}px ${bgPosY}px`,
          backgroundSize: `${sheetWidth}px auto`,
          imageRendering: 'pixelated',
        }}
      />
    )
  }

  // Fallback CSS
  return (
    <div className={`sprite sprite-css sprite-${type.toLowerCase()} ${className} ${animated ? 'animated' : ''}`}>
      <CSSSprite type={type} colors={colors} />
    </div>
  )
}

/**
 * Sprites CSS (fallback)
 */
const CSSSprite = ({ type, colors }) => {
  if (!colors) {
    return <div className="sprite-placeholder" />
  }

  switch (type) {
    case 'PLAYER':
      return (
        <div className="css-sprite player" style={{ '--primary': colors.primary, '--secondary': colors.secondary, '--accent': colors.accent }}>
          <div className="body" />
          <div className="head" />
          <div className="eyes" />
          <div className="hat" />
        </div>
      )

    case 'WALL':
      return (
        <div className="css-sprite wall" style={{ '--primary': colors.primary, '--secondary': colors.secondary, '--accent': colors.accent }}>
          <div className="brick b1" />
          <div className="brick b2" />
          <div className="brick b3" />
          <div className="brick b4" />
        </div>
      )

    case 'KEY':
      return (
        <div className="css-sprite key" style={{ '--primary': colors.primary, '--secondary': colors.secondary, '--accent': colors.accent }}>
          <div className="key-head" />
          <div className="key-shaft" />
          <div className="key-teeth" />
        </div>
      )

    case 'DOOR_CLOSED':
      return (
        <div className="css-sprite door" style={{ '--primary': colors.primary, '--secondary': colors.secondary, '--accent': colors.accent }}>
          <div className="door-frame" />
          <div className="door-panel" />
          <div className="door-lock" />
        </div>
      )

    case 'COIN':
      return (
        <div className="css-sprite coin" style={{ '--primary': colors.primary, '--secondary': colors.secondary, '--accent': colors.accent }}>
          <div className="gem-body" />
          <div className="gem-shine" />
        </div>
      )

    case 'GOAL':
      return (
        <div className="css-sprite goal" style={{ '--primary': colors.primary, '--secondary': colors.secondary, '--accent': colors.accent }}>
          <div className="portal-outer" />
          <div className="portal-inner" />
          <div className="portal-core" />
        </div>
      )

    case 'SPIKE':
      return (
        <div className="css-sprite spike" style={{ '--primary': colors.primary, '--secondary': colors.secondary, '--accent': colors.accent }}>
          <div className="spike-1" />
          <div className="spike-2" />
          <div className="spike-3" />
        </div>
      )

    case 'ENEMY_HORIZONTAL':
      return (
        <div className="css-sprite enemy-h" style={{ '--primary': colors.primary, '--secondary': colors.secondary, '--accent': colors.accent }}>
          <div className="enemy-body" />
          <div className="enemy-eyes" />
          <div className="enemy-horns" />
        </div>
      )

    case 'ENEMY_VERTICAL':
      return (
        <div className="css-sprite enemy-v" style={{ '--primary': colors.primary, '--secondary': colors.secondary, '--accent': colors.accent }}>
          <div className="ghost-body" />
          <div className="ghost-eyes" />
          <div className="ghost-tail" />
        </div>
      )

    case 'ENEMY_CHASE':
      return (
        <div className="css-sprite enemy-chase" style={{ '--primary': colors.primary, '--secondary': colors.secondary, '--accent': colors.accent }}>
          <div className="skull" />
          <div className="skull-eyes" />
          <div className="skull-jaw" />
        </div>
      )

    default:
      return <div className="sprite-placeholder" />
  }
}

export default Sprite
