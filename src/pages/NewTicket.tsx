import React from 'react'
import { Paper, Stack, TextField, Button, Typography } from '@mui/material'
import { useForm, Controller } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { Api } from '../services/api'
import { store } from '../store'
import { upsert } from '../store/slices/tickets'
import { useSelector } from 'react-redux'

export default function NewTicket(){ const nav = useNavigate(); const user = useSelector((s:any)=> s.auth.user)
  const { control, handleSubmit } = useForm({ defaultValues: { subject:'', description:'', priority:'MEDIUM' } })
  const onSubmit = async (data:any)=>{ const t = await Api.createTicket({ ...data, creatorId: user.id }); store.dispatch(upsert(t)); nav(`/tickets/${t.id}`) }
  return (<Paper sx={{p:3}}><Typography variant='h5'>Create Ticket</Typography><form onSubmit={handleSubmit(onSubmit)}><Stack spacing={2} sx={{mt:2}}><Controller name='subject' control={control} render={({field})=>(<TextField label='Subject' {...field} />)} /><Controller name='description' control={control} render={({field})=>(<TextField label='Description' multiline minRows={4} {...field} />)} /><Controller name='priority' control={control} render={({field})=>(<TextField label='Priority' select {...field}><MenuItem value='LOW'>LOW</MenuItem><MenuItem value='MEDIUM'>MEDIUM</MenuItem><MenuItem value='HIGH'>HIGH</MenuItem><MenuItem value='URGENT'>URGENT</MenuItem></TextField>)} /><Button type='submit' variant='contained'>Create</Button></Stack></form></Paper>) }
