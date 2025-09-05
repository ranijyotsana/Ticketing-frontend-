import React from 'react'
import { AppBar, Toolbar, Typography, Button } from '@mui/material'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { store } from '../store'
import { clearAuth } from '../store/slices/auth'
import { useSelector } from 'react-redux'
export default function Header(){ const nav = useNavigate(); const user = useSelector((s:any)=> s.auth.user); const logout = ()=>{ store.dispatch(clearAuth()); nav('/login') }
  return (<AppBar position='sticky'><Toolbar><Typography variant='h6' sx={{ flexGrow:1 }}>Ticketing v2</Typography>{user ? (<><Typography sx={{ mr:2 }}>{user.name} ({user.role})</Typography><Button color='inherit' onClick={logout}>Logout</Button></>) : (<Button color='inherit' component={RouterLink} to='/login'>Login</Button>)}</Toolbar></AppBar>) }
