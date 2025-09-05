import { USERS } from '../data/sample'
import type { User } from '../types'

type AuthResult = { accessToken: string; refreshToken: string; user: User; expiresIn: number }

let accessToken: string | null = null
let tokenExpiry = 0

function makeToken(){ return 'AT-' + Math.random().toString(36).slice(2,12) }
function makeRefresh(){ return 'RT-' + Math.random().toString(36).slice(2,12) }

export async function login(username:string, password:string): Promise<AuthResult> {
  await new Promise(r=>setTimeout(r, 200))
  // simple lookup
  const u = (USERS as any).find((x:any)=> x.username === username)
  if(!u || password !== 'password123') throw new Error('Invalid credentials')
  accessToken = makeToken(); tokenExpiry = Date.now() + 1000*60*5 // 5 minutes
  const refreshToken = makeRefresh()
  // persist refreshToken and user minimally for restore
  try{ localStorage.setItem('mock_refresh_token', refreshToken); localStorage.setItem('mock_user', JSON.stringify(u)) }catch{}
  return { accessToken, refreshToken, user: u, expiresIn: 300 }
}

export async function refresh(refreshToken:string): Promise<{ accessToken:string, expiresIn:number }> {
  await new Promise(r=>setTimeout(r, 150))
  // in mock, any refresh token works
  accessToken = makeToken(); tokenExpiry = Date.now() + 1000*60*5
  return { accessToken, expiresIn: 300 }
}

export function getAccessToken(){ if(accessToken && Date.now() < tokenExpiry) return accessToken; return null }
export function clear(){ accessToken = null; tokenExpiry = 0; try{ localStorage.removeItem('mock_refresh_token'); localStorage.removeItem('mock_user') }catch{} }
