import React, { useEffect, useState } from 'react'
import { Paper, Typography, Box, TextField, MenuItem, Button } from '@mui/material'
import { useParams } from 'react-router-dom'
import { Api } from '../services/api'
import { store } from '../store'
import { upsert } from '../store/slices/tickets'
import { useSelector } from 'react-redux'

export default function TicketDetail(){ const { id='' } = useParams(); const [ticket,setTicket]=useState<any>(null); const user = useSelector((s:any)=> s.auth.user)
  useEffect(()=>{ if(!id) return; (async ()=>{ const t = await Api.getTicket(id); setTicket(t) })() },[id])
  const canEdit = user && (user.role==='AGENT' || user.role==='ADMIN')
  const update = async (patch:any)=>{ if(!ticket) return; const updated = await Api.updateTicket(ticket.id, patch); setTicket(updated); store.dispatch(upsert(updated)) }
  if(!ticket) return <Paper sx={{p:3}}>Ticket not found</Paper>
  return (<Paper sx={{p:3}}><Typography variant='h5'>{ticket.subject}</Typography><Typography variant='body2'>{ticket.description}</Typography><Box sx={{mt:2,display:'flex',gap:1}}><TextField select label='Status' value={ticket.status} onChange={(e)=> canEdit && update({ status: e.target.value })} disabled={!canEdit}>{['OPEN','IN_PROGRESS','RESOLVED','CLOSED','PENDING'].map(s=>(<MenuItem key={s} value={s}>{s}</MenuItem>))}</TextField><TextField select label='Priority' value={ticket.priority} onChange={(e)=> canEdit && update({ priority: e.target.value })} disabled={!canEdit}>{['LOW','MEDIUM','HIGH','URGENT'].map(p=>(<MenuItem key={p} value={p}>{p}</MenuItem>))}</TextField></Box></Paper>) }
