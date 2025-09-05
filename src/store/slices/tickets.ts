import { createSlice } from '@reduxjs/toolkit'
const slice = createSlice({ name:'tickets', initialState: { list: [] }, reducers: { setTickets(state, action:any){ state.list = action.payload }, upsert(state, action:any){ const t = action.payload; const idx = state.list.findIndex((x:any)=> x.id===t.id); if(idx>=0) state.list[idx] = t; else state.list.unshift(t) } } })
export const { setTickets, upsert } = slice.actions
export default slice.reducer
