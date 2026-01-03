import Game from './components/Game'

function App() {
  return (
    <>
      <h1 style={{ 
        fontSize: '2.2rem', 
        textShadow: '0 0 20px rgba(233, 69, 96, 0.5)',
        letterSpacing: '4px',
        marginBottom: '5px'
      }}>
        🏰 DUNGEON ESCAPE
      </h1>
      <Game />
      <div style={{ 
        fontSize: '0.85rem', 
        opacity: 0.6,
        marginTop: '15px',
        textAlign: 'center',
        lineHeight: '1.6'
      }}>
        <div>⬆️⬇️⬅️➡️ o WASD para moverse | R para reiniciar</div>
        <div style={{ marginTop: '5px' }}>
          🔑 Llaves abren 🔒 | 💎 Gemas desbloquean 🚪 | ⚡👾 = Peligro
        </div>
      </div>
    </>
  )
}

export default App
