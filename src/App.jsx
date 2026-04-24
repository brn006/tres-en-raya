import { useState } from 'react'
import './App.css'
import escudoImage from './assets/escudo.webp'

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [isXNext, setIsXNext] = useState(true)
  const [winner, setWinner] = useState(null)

  // Calcular ganador
  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ]
    
    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i]
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return squares[a]
      }
    }
    return null
  }

  // Manejar click en un cuadro
  const handleClick = (index) => {
    if (board[index] || winner) return

    const newBoard = [...board]
    newBoard[index] = isXNext ? 'X' : 'O'
    setBoard(newBoard)

    const gameWinner = calculateWinner(newBoard)
    if (gameWinner) {
      setWinner(gameWinner)
    }

    setIsXNext(!isXNext)
  }

  // Reiniciar juego
  const handleReset = () => {
    setBoard(Array(9).fill(null))
    setIsXNext(true)
    setWinner(null)
  }

  // Determinar mensaje
  const isBoardFull = board.every(square => square !== null)
  const statusMessage = winner
    ? `¡Victoria de ${winner}!!!`
    : isBoardFull
    ? '¡Empate!'
    : `Turno de ${isXNext ? 'X' : 'O'}`

  return (
    
    <div className="app-container" style={{ backgroundImage: `url(${escudoImage})`}} >
      <header className="header">
        <div className="header-textbox">
          <h1>Tres en Raya</h1>
          <p className="subtitle">Republica Dominicana</p>
        </div>
      </header>

      <div className="game-section" >
        <div className="status-bar">
          <span className={`status ${winner ? 'winner' : ''}`}>
            {statusMessage}
          </span>
        </div>

        <div className="board" >
          {board.map((value, index) => (
            <button
              key={index}
              className={`square ${value ? `player-${value.toLowerCase()}` : ''}`}
              onClick={() => handleClick(index)}
              disabled={winner || board[index] !== null}
            >
              {value}
            </button>
          ))}
        </div>

        <button className="reset-btn" onClick={handleReset}>
           Reiniciar Partida
        </button>
      </div>

      <footer className="footer">
        <div className="footer-textbox">
          <p>¡¡Viva la República Dominicana!!</p>
        </div>
      </footer>
    </div>
  )
}

export default App