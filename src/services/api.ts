import { TICKETS } from '../data/sample'

const LS_TICKETS = 'tickets_v3'
const LS_MESSAGES = 'messages_v3'

function seed(){
  if(!localStorage.getItem(LS_TICKETS)) localStorage.setItem(LS_TICKETS, JSON.stringify(TICKETS))
  if(!localStorage.getItem(LS_MESSAGES)) localStorage.setItem(LS_MESSAGES, JSON.stringify([]))
}
seed()

function readTickets(){ return JSON.parse(localStorage.getItem(LS_TICKETS) || '[]') }
function saveTickets(arr:any[]){ localStorage.setItem(LS_TICKETS, JSON.stringify(arr)) }
function readMessages(){ return JSON.parse(localStorage.getItem(LS_MESSAGES) || '[]') }
function saveMessages(arr:any[]){ localStorage.setItem(LS_MESSAGES, JSON.stringify(arr)) }

function emit(dest:string, payload:any){ const s = (window as any).__LOCAL_PUSH__; if(s && s.emit) s.emit(dest, payload) }

export const Api = {
  async listTickets(q:any={}){
    await new Promise(r=>setTimeout(r,100))
    let arr = readTickets()
    if(q.creatorId) arr = arr.filter((t:any)=> t.creatorId === q.creatorId)
    if(q.assigneeId) arr = arr.filter((t:any)=> t.assigneeId === q.assigneeId)
    if(q.status) arr = arr.filter((t:any)=> t.status === q.status)
    if(q.priority) arr = arr.filter((t:any)=> t.priority === q.priority)
    // simple sort
    const page = q.page || 1, pageSize = q.pageSize || 10
    const total = arr.length; const items = arr.slice((page-1)*pageSize, (page-1)*pageSize + pageSize)
    return { items, total, page, pageSize }
  },
  async getTicket(id:string){
    await new Promise(r=>setTimeout(r,80))
    const t = readTickets().find((x:any)=> x.id===id); if(!t) throw new Error('Not found'); return t
  },
  async createTicket(payload:any){
    await new Promise(r=>setTimeout(r,100))
    const id = 'T-'+Math.random().toString(36).slice(2,8); const now = new Date().toISOString()
    const t = { id, subject: payload.subject, description: payload.description, status: 'OPEN', priority: payload.priority||'MEDIUM', assigneeId: payload.assigneeId||null, creatorId: payload.creatorId, tags: payload.tags||[], createdAt: now, updatedAt: now }
    const arr = readTickets(); arr.unshift(t); saveTickets(arr); emit('/tickets/new', t); return t
  },
  async updateTicket(id:string, patch:any){
    await new Promise(r=>setTimeout(r,80))
    const arr = readTickets(); const idx = arr.findIndex((x:any)=> x.id===id); if(idx===-1) throw new Error('Not found')
    arr[idx] = { ...arr[idx], ...patch, updatedAt: new Date().toISOString() }; saveTickets(arr); emit('/tickets/updates', arr[idx]); return arr[idx]
  },
  async listMessages(ticketId:string){
    await new Promise(r=>setTimeout(r,60))
    return readMessages().filter((m:any)=> m.ticketId === ticketId)
  },
  async sendMessage(ticketId:string, senderId:string, body:string){
    await new Promise(r=>setTimeout(r,60))
    const id = 'M-'+Math.random().toString(36).slice(2,8); const now = new Date().toISOString(); const m = { id, ticketId, senderId, body, createdAt: now }
    const arr = readMessages(); arr.push(m); saveMessages(arr); emit('/messages/new', m); emit(`/tickets/${ticketId}/messages`, m); return m
  }
}
