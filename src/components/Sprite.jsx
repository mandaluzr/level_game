import { useState, useEffect } from 'react'
import { 
  SPRITE_SCALE, 
  SPRITE_PATHS,
  SPRITE_DIMENSIONS,
  USE_INDIVIDUAL_SPRITES,
  CSS_COLORS
} from '../config/sprites'
import { useTheme } from '../context/ThemeContext'
import './Sprite.css'

/**
 * Obtiene los colores del sprite basándose en el tema actual
 */
const getThemedColors = (type, themeColors) => {
  switch (type) {
    case 'PLAYER':
      return { 
        primary: themeColors.playerPrimary, 
        secondary: themeColors.playerSecondary, 
        accent: themeColors.playerSkin 
      }
    case 'KEY':
      return { 
        primary: themeColors.keyPrimary, 
        secondary: themeColors.keySecondary, 
        accent: themeColors.keyPrimary 
      }
    case 'DOOR_CLOSED':
      return { 
        primary: themeColors.doorPrimary, 
        secondary: themeColors.doorSecondary, 
        accent: themeColors.keyPrimary 
      }
    case 'COIN':
      return { 
        primary: themeColors.coinPrimary, 
        secondary: themeColors.coinSecondary, 
        accent: '#fff' 
      }
    case 'GOAL':
      return { 
        primary: themeColors.goalPrimary, 
        secondary: themeColors.goalSecondary, 
        accent: '#fff' 
      }
    case 'SPIKE':
      return { 
        primary: themeColors.spikePrimary, 
        secondary: themeColors.spikeSecondary, 
        accent: '#fff' 
      }
    case 'ENEMY_HORIZONTAL':
      return { 
        primary: themeColors.enemyHPrimary, 
        secondary: themeColors.enemyHSecondary, 
        accent: '#fff' 
      }
    case 'ENEMY_VERTICAL':
      return { 
        primary: themeColors.enemyVPrimary, 
        secondary: themeColors.enemyVSecondary, 
        accent: '#333' 
      }
    case 'ENEMY_CHASE':
      return { 
        primary: themeColors.enemyChasePrimary, 
        secondary: themeColors.enemyChaseSecondary, 
        accent: '#f5f5dc' 
      }
    case 'WALL':
      return { 
        primary: themeColors.wall, 
        secondary: themeColors.wallAccent, 
        accent: themeColors.wallHighlight 
      }
    default:
      return { primary: '#888', secondary: '#666', accent: '#aaa' }
  }
}

/**
 * Componente que renderiza un sprite
 * Usa imágenes individuales del 0x72 Dungeon Tileset II
 */
const Sprite = ({ type, animated = false, className = '' }) => {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const theme = useTheme()
  const themedColors = getThemedColors(type, theme.colors)

  const spritePath = SPRITE_PATHS[type]
  const dimensions = SPRITE_DIMENSIONS[type] || { width: 16, height: 16 }

  useEffect(() => {
    if (!USE_INDIVIDUAL_SPRITES || !spritePath) {
      setImageLoaded(false)
      return
    }

    const img = new Image()
    img.onload = () => {
      setImageLoaded(true)
      setHasError(false)
    }
    img.onerror = () => {
      setImageLoaded(false)
      setHasError(true)
    }
    img.src = spritePath
  }, [spritePath])

  // Renderizar con imagen individual
  if (USE_INDIVIDUAL_SPRITES && spritePath && imageLoaded && !hasError) {
    const displayWidth = dimensions.width * SPRITE_SCALE
    const displayHeight = dimensions.height * SPRITE_SCALE

    return (
      <div
        className={`sprite sprite-image ${className} ${animated ? 'animated' : ''}`}
        style={{
          position: 'absolute',
          bottom: '2px',
          left: '0',
          right: '0',
          margin: '0 auto',
          width: 'fit-content',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
        }}
      >
        <img
          src={spritePath}
          alt={type}
          style={{
            width: displayWidth,
            height: displayHeight,
            imageRendering: 'pixelated',
            pointerEvents: 'none',
          }}
        />
      </div>
    )
  }

  // Fallback CSS
  return (
    <div className={`sprite sprite-css sprite-${type.toLowerCase()} ${className} ${animated ? 'animated' : ''}`}>
      <CSSSprite type={type} colors={themedColors} />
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
