import { useState } from 'react'
import { Bot, Hash } from 'lucide-react'

export function BotDemo({ option, content }) {
  const [choice, setChoice] = useState(null)
  const reply = choice === null ? null : option.replies[choice]

  return (
    <div className="demo bot-demo">
      <p className="bot-channel"><Hash aria-hidden="true" /> {content.channel}</p>
      <div className="bot-messages">
        <div className="bot-message bot-question">
          <span className="bot-avatar" aria-hidden="true">A</span>
          <div><strong>Ana</strong><p>{option.question}</p></div>
        </div>
        <div className="bot-message bot-reply">
          <span className="bot-avatar is-bot" aria-hidden="true"><Bot /></span>
          <div>
            <strong>{content.name} <small>BOT</small></strong>
            <div className="bot-answer">
              <span className="bot-typing" aria-hidden="true"><i /><i /><i /></span>
              <div className="bot-card">
                <p className="bot-card-title">{option.title}</p>
                <p role="status">{reply ?? option.answer}</p>
                <div className="bot-choices">
                  {option.choices.map((text, index) => <button type="button" aria-pressed={choice === index} onClick={() => setChoice(index)} key={text}>{text}</button>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="bot-input" aria-hidden="true">{content.input}</p>
    </div>
  )
}
