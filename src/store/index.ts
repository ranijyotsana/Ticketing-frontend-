import { configureStore } from '@reduxjs/toolkit'
import auth from './slices/auth'
import tickets from './slices/tickets'
import messages from './slices/messages'
import users from './slices/users'
import { load, save } from '../utils/storage'

const pre = load()
export const store = configureStore({ reducer: { auth, tickets, messages, users }, preloadedState: pre })
store.subscribe(()=> save(store.getState()))
export type RootState = ReturnType<typeof store.getState>
