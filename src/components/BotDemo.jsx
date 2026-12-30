import { Bot, Hash } from 'lucide-react'

export function BotDemo({ option, run, content }) {
  return (
    <div className="demo bot-demo" key={run}>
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
                <p>{option.answer}</p>
                <p className="bot-choices">{option.choices.map((choice) => <span key={choice}>{choice}</span>)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="bot-input" aria-hidden="true">{content.input}</p>
    </div>
  )
}
