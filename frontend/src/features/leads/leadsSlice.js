import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../services/api.js'

export const fetchLeads = createAsyncThunk('leads/fetch', async () => {
  const { data } = await api.get('/leads')
  return data
})

export const createLead = createAsyncThunk('leads/create', async (payload) => {
  const { data } = await api.post('/leads', payload)
  return data
})

const slice = createSlice({
  name: 'leads',
  initialState: { items: [], status: 'idle' },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchLeads.pending, (s)=>{s.status='loading'})
     .addCase(fetchLeads.fulfilled, (s,a)=>{s.status='succeeded'; s.items=a.payload})
     .addCase(createLead.fulfilled, (s,a)=>{s.items.unshift(a.payload)})
  }
})

export default slice.reducer
