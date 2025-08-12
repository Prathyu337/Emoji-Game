// Write your code here.
import './index.css'

const WinOrLoseCard = ({isWon, score, playAgain}) => {
  const imgUrl = isWon
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  const resultText = isWon ? 'You Won' : 'You Lose'
  const scoreText = isWon ? 'Best Score' : 'Score'

  return (
    <div className="win-or-lose-card">
      <div className="result-text-container">
        <h1 className="result-text">{resultText}</h1>
        <p className="score-label">{scoreText}</p>
        <p className="score-value">{score}/12</p>
        <button className="play-again-btn" type="button" onClick={playAgain}>
          Play Again
        </button>
      </div>
      <img src={imgUrl} alt="win or lose" className="win-lose-img" />
    </div>
  )
}

export default WinOrLoseCard
