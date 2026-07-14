import { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setDraft } from '../store/chatSlice'
import { sendToAgent } from '../utils/agentSend'

export default function AIChatPanel() {
  const dispatch = useDispatch()
  const chat = useSelector((state) => state.chat)
  const scrollRef = useRef(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [chat.messages])

  const send = async () => {
    if (!chat.draft.trim() || chat.status === 'loading') return
    await sendToAgent(dispatch, chat.draft)
  }

  return (
    <div className="panel">
      <div className="panel-header">
        <span className="status-dot" /> AI Assistant
      </div>
      <div className="panel-body" style={{ display: 'flex', flexDirection: 'column' }}>
        <div className="chat-messages" ref={scrollRef}>
          {chat.messages.length === 0 && (
            <div className="chat-empty">
              Log interaction details here (e.g. "Met Dr. Smith, discussed Product X
              efficacy, positive sentiment, shared brochure") or use the voice-note
              mic under Topics Discussed.
            </div>
          )}
          {chat.messages.map((m, i) => (
            <div key={i} className={`chat-bubble ${m.role}`}>
              {m.content}
            </div>
          ))}
          {chat.status === 'loading' && <div className="chat-bubble assistant">Thinking…</div>}
        </div>
      </div>
      <div className="chat-input-row">
        <input
          placeholder="Describe interaction..."
          value={chat.draft}
          onChange={(e) => dispatch(setDraft(e.target.value))}
          onKeyDown={(e) => e.key === 'Enter' && send()}
        />
        <button className="btn btn-primary" onClick={send}>Log</button>
      </div>
    </div>
  )
}
