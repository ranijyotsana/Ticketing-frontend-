import { createSlice } from '@reduxjs/toolkit'
const slice = createSlice({ name:'auth', initialState: { accessToken: null, refreshToken: localStorage.getItem('mock_refresh_token') || null, user: JSON.parse(localStorage.getItem('mock_user')||'null') }, reducers: { setAuth(state, action:any){ state.accessToken = action.payload.accessToken; state.refreshToken = action.payload.refreshToken; state.user = action.payload.user }, clearAuth(state){ state.accessToken = null; state.refreshToken = null; state.user = null; try{ localStorage.removeItem('mock_refresh_token'); localStorage.removeItem('mock_user') }catch{} } } })
export const { setAuth, clearAuth } = slice.actions
export default slice.reducer
