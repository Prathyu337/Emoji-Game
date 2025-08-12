// Write your code here.
import './index.css'

const EmojiCard = ({emojiDetails, onClickEmoji}) => {
  const {id, emojiUrl, emojiName} = emojiDetails

  return (
    <li className="emoji-card">
      <button className="emoji-button" type="button" onClick={() => onClickEmoji(id)}>
        <img src={emojiUrl} alt={emojiName} className="emoji-img" />
      </button>
    </li>
  )
}

export default EmojiCard

