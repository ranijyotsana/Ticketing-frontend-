import React, { useEffect, useMemo, useState } from 'react'
import { Paper, Typography, Box, TextField, Stack, Button, MenuItem } from '@mui/material'
import { Api } from '../services/api'
import { store } from '../store'
import { setTickets, upsert } from '../store/slices/tickets'
import { useSelector } from 'react-redux'
import { Link as RouterLink } from 'react-router-dom'

export default function Tickets(){ const user = useSelector((s:any)=> s.auth.user); const tickets = useSelector((s:any)=> s.tickets.list)
  const [query,setQuery] = useState({ page:1, pageSize:10, status:'', priority:'', search:'' })
  useEffect(()=>{ fetch() }, [query])
  useEffect(()=>{ const p=(window as any).__LOCAL_PUSH__; if(p){ p.subscribe('/tickets/new',(m:any)=> store.dispatch(upsert(JSON.parse(m.body)))) ; p.subscribe('/tickets/updates',(m:any)=> store.dispatch(upsert(JSON.parse(m.body)))) } }, [])
  async function fetch(){ const q:any = { page: query.page, pageSize: query.pageSize }; if(user.role==='CUSTOMER') q.creatorId = user.id; if(user.role==='AGENT') q.assigneeId = user.id; if(query.status) q.status = query.status; if(query.priority) q.priority = query.priority; const res = await Api.listTickets(q); store.dispatch(setTickets(res.items || res.items)) }
  const filtered = useMemo(()=> tickets.filter((t:any)=> t.subject.toLowerCase().includes(query.search.toLowerCase())), [tickets,query.search])
  return (<Paper sx={{p:3}}><Stack spacing={2}><Typography variant='h5'>Tickets</Typography><Box sx={{display:'flex',gap:1}}><TextField size='small' placeholder='Search' value={query.search} onChange={(e)=> setQuery(q=>({...q, search: e.target.value}))} /><TextField size='small' select value={query.status} onChange={(e)=> setQuery(q=>({...q, status: e.target.value}))}><MenuItem value=''>Any</MenuItem>{['OPEN','IN_PROGRESS','RESOLVED','CLOSED','PENDING'].map(s=>(<MenuItem key={s} value={s}>{s}</MenuItem>))}</TextField><TextField size='small' select value={query.priority} onChange={(e)=> setQuery(q=>({...q, priority: e.target.value}))}><MenuItem value=''>Any</MenuItem>{['LOW','MEDIUM','HIGH','URGENT'].map(p=>(<MenuItem key={p} value={p}>{p}</MenuItem>))}</TextField><Button variant='contained' component={RouterLink} to='/tickets/new'>New Ticket</Button></Box><Box>{filtered.map((t:any)=>(<Box key={t.id} sx={{border:'1px solid #eee',p:2,mb:1}}><RouterLink to={`/tickets/${t.id}`}>{t.subject}</RouterLink><Typography variant='caption' sx={{display:'block'}}>{t.priority} • {t.status}</Typography></Box>))}</Box></Stack></Paper>) }
