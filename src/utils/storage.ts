export const load = (key='app_v3') => { try{ const s = localStorage.getItem(key); return s ? JSON.parse(s) : undefined }catch{return undefined} }
export const save = (state:any, key='app_v3') => { try{ const toSave = { tickets: state.tickets, messages: state.messages, users: state.users, auth: { user: state.auth.user, refreshToken: state.auth.refreshToken } }; localStorage.setItem(key, JSON.stringify(toSave)) }catch{} }
export const clearAll = (key='app_v3')=>{ try{ localStorage.removeItem(key) }catch{} }
