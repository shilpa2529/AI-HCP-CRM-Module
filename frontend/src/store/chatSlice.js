import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { api } from '../api/client'

function makeSessionId() {
  return 'sess_' + Math.random().toString(36).slice(2) + Date.now().toString(36)
}

const initialState = {
  sessionId: makeSessionId(),
  draft: '',
  messages: [], // { role: 'user'|'assistant'|'tool', content }
  status: 'idle',
}

// IMPORTANT: the message is passed as the thunk argument (not read from
// state.draft inside the payload creator). createAsyncThunk dispatches the
// `pending` action - which clears state.draft - BEFORE this function body
// runs, so reading chat.draft in here would always see an already-cleared
// value and send an empty message to the backend.
export const sendChatMessage = createAsyncThunk(
  'chat/send',
  async (message, { getState }) => {
    const { chat } = getState()
    const res = await api.post('/api/chat', {
      session_id: chat.sessionId,
      message,
    })
    return { userMessage: message, ...res }
  }
)

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setDraft(state, action) {
      state.draft = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendChatMessage.pending, (state, action) => {
        const msg = (action.meta.arg || '').trim()
        if (msg) {
          state.messages.push({ role: 'user', content: msg })
        }
        state.draft = ''
        state.status = 'loading'
      })
      .addCase(sendChatMessage.fulfilled, (state, action) => {
        state.status = 'succeeded'
        for (const evt of action.payload.tool_events || []) {
          state.messages.push({ role: 'tool', content: `${evt.tool} → ${evt.output}` })
        }
        state.messages.push({ role: 'assistant', content: action.payload.reply })
      })
      .addCase(sendChatMessage.rejected, (state, action) => {
        state.status = 'failed'
        const detail = action.error?.message || 'Unknown error contacting the backend.'
        state.messages.push({
          role: 'assistant',
          content: `⚠️ ${detail}`,
        })
      })
  },
})

export const { setDraft } = chatSlice.actions
export default chatSlice.reducer
