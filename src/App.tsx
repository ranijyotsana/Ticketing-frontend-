import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Header from './components/Header'
import Login from './pages/Login'
import Tickets from './pages/Tickets'
import TicketDetail from './pages/TicketDetail'
import NewTicket from './pages/NewTicket'
import NotFound from './pages/NotFound'
import Protected from './components/Protected'
import { push } from './services/push'

export default function App(){ useEffect(()=>{ push.connect() }, [])
  return (<div><Header /><main style={{ padding:20 }}><Routes><Route path='/login' element={<Login/>} /><Route path='/tickets' element={<Protected><Tickets/></Protected>} /><Route path='/tickets/new' element={<Protected><NewTicket/></Protected>} /><Route path='/tickets/:id' element={<Protected><TicketDetail/></Protected>} /><Route path='/' element={<Navigate to='/tickets' replace />} /><Route path='*' element={<NotFound/>} /></Routes></main></div>) }
