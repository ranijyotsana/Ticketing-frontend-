import React from 'react'
import { Paper, Stack, TextField, Button, Typography, Alert } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { login } from '../services/auth'
import { store } from '../store'
import { setAuth } from '../store/slices/auth'

const schema = z.object({
  username: z.string().min(3, 'Username is required'),
  password: z.string().min(6, 'Password must be at least 6 characters')
})

export default function Login(){
  const nav = useNavigate()
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(schema), defaultValues: { username: '', password: '' } })
  const [error, setError] = React.useState('')

  const onSubmit = async (data:any) => {
    setError('')
    try{
      const res = await login(data.username, data.password)
      store.dispatch(setAuth(res))
      nav('/tickets')
    }catch(e:any){
      setError(String(e.message || e))
    }
  }

  return (
    <Paper sx={{ p:3, maxWidth:480, mx:'auto', mt:6 }}>
      <Typography variant='h5' sx={{ mb:1 }}>Sign in</Typography>
      <Typography variant='body2' sx={{ mb:2 }}>Enter your username and password (password for demo accounts is <b>password123</b>). See README for full demo credentials and Docker instructions.</Typography>
      {error && <Alert severity='error' sx={{ mb:2 }}>{error}</Alert>}
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack spacing={2}>
          <TextField label='Username' {...register('username')} error={Boolean(errors.username)} helperText={errors.username?.message as any} />
          <TextField label='Password' type='password' {...register('password')} error={Boolean(errors.password)} helperText={errors.password?.message as any} />
          <Button type='submit' variant='contained' disabled={isSubmitting}>Sign in</Button>
        </Stack>
      </form>
    </Paper>
  )
}
