/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {
    clickedEmojis: [],
    score: 0,
    topScore: 0,
    gameOver: false,
    isWon: false,
  }

  shuffledEmojisList = () => {
    const {emojisList} = this.props
    return [...emojisList].sort(() => Math.random() - 0.5) // Keep original list intact
  }

  onClickEmoji = id => {
    const {clickedEmojis, score, topScore} = this.state

    if (clickedEmojis.includes(id)) {
      this.setState({gameOver: true, isWon: false})
    } else {
      const newClickedEmojis = [...clickedEmojis, id]
      const newScore = score + 1

      if (newScore === this.props.emojisList.length) {
        this.setState({
          gameOver: true,
          isWon: true,
          score: newScore,
          topScore: Math.max(newScore, topScore),
        })
      } else {
        this.setState({
          clickedEmojis: newClickedEmojis,
          score: newScore,
        })
      }
    }
  }

  playAgain = () => {
    this.setState({
      clickedEmojis: [],
      score: 0,
      gameOver: false,
    })
  }

  render() {
    const {score, topScore, gameOver, isWon} = this.state
    const shuffledEmojis = this.shuffledEmojisList()

    return (
      <div className="emoji-game-container">
        <NavBar score={score} topScore={topScore} gameOver={gameOver} />
        <div className="game-body">
          {gameOver ? (
            <WinOrLoseCard isWon={isWon} score={score} playAgain={this.playAgain} />
          ) : (
            <ul className="emojis-list">
              {shuffledEmojis.map(emoji => (
                <EmojiCard key={emoji.id} emojiDetails={emoji} onClickEmoji={this.onClickEmoji} />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default EmojiGame
