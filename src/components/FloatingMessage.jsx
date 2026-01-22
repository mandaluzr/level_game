/**
 * Componente que muestra mensajes flotantes temporales
 */
const FloatingMessage = ({ message }) => {
  if (!message) return null

  return (
    <div className="floating-message">
      {message}
    </div>
  )
}

export default FloatingMessage



