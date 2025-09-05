import { createSlice } from '@reduxjs/toolkit'
const slice = createSlice({ name:'messages', initialState: { byTicket: {} }, reducers: { setMessages(state, action:any){ state.byTicket[action.payload.ticketId] = action.payload.items }, addMessage(state, action:any){ const m = action.payload; const arr = state.byTicket[m.ticketId] ?? []; arr.push(m); state.byTicket[m.ticketId] = arr } } })
export const { setMessages, addMessage } = slice.actions
export default slice.reducer
