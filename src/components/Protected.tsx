import React from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
export default function Protected({ children } : any){ const token = useSelector((s:any)=> s.auth.accessToken); return token ? children : <Navigate to='/login' replace /> }
