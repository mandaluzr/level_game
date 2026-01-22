import { createContext, useContext } from 'react'
import { THEMES } from '../config/themes'

/**
 * Contexto para el tema visual del nivel actual
 */
const ThemeContext = createContext(THEMES.DUNGEON)

/**
 * Hook para acceder al tema actual
 */
export const useTheme = () => {
  const theme = useContext(ThemeContext)
  return theme
}

/**
 * Provider del tema
 */
export const ThemeProvider = ({ themeName, children }) => {
  const theme = THEMES[themeName] || THEMES.DUNGEON
  
  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  )
}

export default ThemeContext

