import { sendChatMessage } from '../store/chatSlice'
import { hydrateFromInteraction } from '../store/interactionSlice'

/**
 * Sends a message to the LangGraph agent (via /api/chat) and, if the agent
 * logged or edited an interaction as a result, hydrates the read-only
 * Interaction Details panel with the latest record. Shared by the manual
 * chat input and the voice-note mic control so both paths behave
 * identically.
 *
 * The message is passed directly as the thunk argument (see chatSlice.js)
 * rather than via state.draft, to avoid a race where the pending reducer
 * clears the draft before the API call reads it.
 */
export async function sendToAgent(dispatch, text) {
  const trimmed = (text || '').trim()
  if (!trimmed) return null

  const action = await dispatch(sendChatMessage(trimmed))
  if (sendChatMessage.fulfilled.match(action) && action.payload.interaction) {
    dispatch(hydrateFromInteraction(action.payload.interaction))
  }
  return action
}
